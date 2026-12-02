import { Clock, ExternalLink, Mail, MapPin } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import { HexTile } from '../components/Decor'
import DemoForm from '../components/DemoForm'
import Faq from '../components/Faq'
import { PageHero, SectionHead } from '../components/Section'
import { CONTACT } from '../data/siteContent'

const FIELDS = [
  { name: 'name', label: 'Name', required: true, placeholder: 'Your full name', autoComplete: 'name', span: 1 },
  { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'info@adarbiq.com', autoComplete: 'email', span: 1 },
  { name: 'phone', label: 'Phone', type: 'tel', placeholder: 'Your phone number', autoComplete: 'tel', span: 1 },
  { name: 'company', label: 'Company', placeholder: 'Your company name', autoComplete: 'organization', span: 1 },
  {
    name: 'service',
    label: 'Service Interested In',
    type: 'select',
    placeholder: 'Select a service',
    options: ['Web Development', 'Mobile App Development', 'Game Development', 'UI/UX Design', 'Custom Software', 'Cloud Solutions', 'Cybersecurity', 'Digital Transformation'],
    span: 2,
  },
  { name: 'message', label: 'Message', required: true, type: 'textarea', rows: 5, placeholder: 'Tell us about your project...' },
]

const FAQ = [
  { q: 'How long does a typical project take?', a: 'Project timelines vary depending on complexity and scope. Simple websites typically take 2-4 weeks, while complex applications can take 3-6 months. We provide detailed timelines during the planning phase.' },
  { q: 'Do you provide ongoing support?', a: 'Yes, we offer comprehensive maintenance and support packages to keep your solution running smoothly and up-to-date with the latest technologies.' },
  { q: 'What technologies do you use?', a: 'We use modern, industry-standard technologies including React, Node.js, Python, AWS, and more. We choose the best technology stack for each specific project.' },
]

const INFO = [
  { icon: Mail, title: 'Email', description: 'Send us an email anytime' },
  { icon: MapPin, title: 'Address', description: 'Visit our office' },
  { icon: Clock, title: 'Business Hours', description: "We're here to help" },
]

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Let's talk"
        title="Contact Us"
        intro="Ready to start your next project? We'd love to hear from you. Send us a message and we'll respond as soon as possible."
        crumbs={[{ label: 'Contact' }]}
      />

      <section className="bg-white pb-16 pt-4 sm:pb-20">
        <div className="container-x grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <AnimatedSection>
            <div className="relative pb-3 pr-3">
              <div className="absolute inset-0 left-3 top-3 rounded-md border border-royal-200 bg-royal-50" aria-hidden="true" />
              <div className="card card-flat relative border-royal p-6 sm:p-8">
                <h2 className="mb-6 text-2xl font-bold">Send Us a Message</h2>
                <DemoForm fields={FIELDS} submitLabel="Send Message" eventName="contact_submit" mailSubject="Enquiry from adarbiq.com" successTitle="Message checked. Nothing was sent." />
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.08} className="space-y-5">
            <div className="card p-6">
              <ul className="space-y-6 text-sm">
                {INFO.map(({ icon, title, description }) => (
                  <li key={title} className="flex gap-4">
                    <HexTile icon={icon} size={44} />
                    <div className="min-w-0">
                      <div className="num text-[11px] uppercase tracking-wider text-ink-600">{title}</div>
                      {title === 'Email' && <a href={`mailto:${CONTACT.email}`} className="mt-1 block break-words font-semibold text-ink hover:text-royal">{CONTACT.email}</a>}
                      {title === 'Address' && <address className="mt-1 not-italic leading-relaxed">{CONTACT.addressLines.map((l) => <span key={l} className="block">{l}</span>)}</address>}
                      {title === 'Business Hours' && <span className="mt-1 block leading-relaxed">{CONTACT.hours.map((h) => <span key={h} className="block">{h}</span>)}</span>}
                      <div className="mt-1 text-xs text-ink-600">{description}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-3 text-xl font-bold">Find Us</h2>
              <div className="card card-flat overflow-hidden">
                <iframe title="Adarbiq Location" src={CONTACT.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-60 w-full border-0" />
                <a href={CONTACT.mapLink} target="_blank" rel="noreferrer" className="num flex items-center justify-between border-t border-edge bg-mist px-5 py-3 text-xs text-ink-600 hover:text-royal">
                  Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-bold">Quick Response</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">We typically respond to all inquiries within 24 hours. For urgent matters, please email us directly.</p>
            </div>
            <div className="card p-6">
              <h3 className="text-lg font-bold">Free Consultation</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">Schedule a free 30-minute consultation to discuss your project requirements and get expert advice.</p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="band">
        <div className="container-x">
          <SectionHead title="Frequently Asked Questions" />
          <div className="mt-10">
            <Faq items={FAQ} />
          </div>
        </div>
      </section>
    </>
  )
}
