import { PageHero } from '../components/Section'
import { CONTACT } from '../data/siteContent'

const SECTIONS = [
  {
    title: 'Information We Collect',
    body: [
      'At Adarbiq, we collect information you provide directly to us (for example when you request a quote, subscribe, or contact support). This can include your name, company, email, phone, website URL, budget range and project details you share. We also collect certain data automatically such as device information, IP address, pages visited and interactions with our site.',
    ],
  },
  {
    title: 'How We Use Your Information',
    body: ['We use the information we collect to:'],
    list: [
      'Provide, maintain, and improve our services',
      'Process transactions and send related information',
      'Send technical notices, updates, and support messages',
      'Respond to your comments and questions',
      'Monitor and analyze trends and usage',
      'Run digital marketing campaigns (paid media, email) with your consent',
      'Measure conversions and attribute revenue to campaigns',
    ],
  },
  {
    title: 'Information Sharing',
    body: ['We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share your information in certain limited circumstances, such as with service providers who assist us in operating our website or conducting our business.'],
  },
  {
    title: 'Cookies, Pixels and Analytics',
    body: ['We use cookies and similar technologies (including pixels and tags) to operate the site, remember preferences and understand performance. We also use analytics tools (e.g., Google Analytics 4) to measure usage, and advertising platforms (e.g., Google/Meta/LinkedIn) to run campaigns and measure conversions.'],
    list: [
      'You can control cookies via your browser settings.',
      'We may use server-side tagging or third-party platforms for more accurate attribution.',
      'Data is aggregated and not used to identify you personally unless you submit forms.',
    ],
  },
  {
    title: 'Affiliate Links and Monetisation',
    body: ['Some pages may contain affiliate links or promotional offers. If you click an affiliate link and make a purchase, we may receive a commission at no additional cost to you. We only recommend tools or services we believe can provide value.'],
  },
  {
    title: 'Data Security',
    body: ['We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure, so we cannot guarantee absolute security.'],
  },
  {
    title: 'Your Choices',
    body: ['You can opt-out of marketing communications at any time and request access, correction or deletion of your data, subject to applicable law.'],
  },
  {
    title: 'Legal Basis',
    body: ['We process personal data based on consent, contract performance, legitimate interests and/or legal obligations, depending on the context.'],
  },
  {
    title: 'Changes to This Policy',
    body: ['We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the "Last updated" date.'],
  },
]

export default function PrivacyPolicy() {
  return (
    <>
      <PageHero title="Privacy Policy" intro="Last updated: 2 December 2026" crumbs={[{ label: 'Privacy Policy' }]} />
      <section className="bg-white pb-16 pt-4 sm:pb-20">
        <div className="container-x grid gap-10 lg:grid-cols-[14rem_1fr]">
          <nav aria-label="On this page" className="hidden lg:block">
            <ul className="sticky top-36 space-y-2.5 border-l-2 border-edge pl-4 text-sm">
              {SECTIONS.map((s, i) => (
                <li key={s.title}>
                  <a href={`#p-${i}`} className="text-ink-600 transition hover:text-royal">{i + 1}. {s.title}</a>
                </li>
              ))}
              <li><a href="#p-contact" className="text-ink-600 transition hover:text-royal">{SECTIONS.length + 1}. Contact Us</a></li>
            </ul>
          </nav>
          <article className="max-w-3xl space-y-10">
            {SECTIONS.map((s, i) => (
              <section key={s.title} id={`p-${i}`} className="scroll-mt-40">
                <h2 className="text-xl font-bold sm:text-2xl"><span className="num mr-2 text-royal">{String(i + 1).padStart(2, '0')}</span>{s.title}</h2>
                {s.body && s.body.map((p) => <p key={p.slice(0, 20)} className="mt-3 leading-relaxed text-ink-600">{p}</p>)}
                {s.list && (
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-ink-600 marker:text-cyan">
                    {s.list.map((l) => <li key={l}>{l}</li>)}
                  </ul>
                )}
              </section>
            ))}
            <section id="p-contact" className="scroll-mt-40">
              <h2 className="text-xl font-bold sm:text-2xl"><span className="num mr-2 text-royal">{String(SECTIONS.length + 1).padStart(2, '0')}</span>Contact Us</h2>
              <p className="mt-3 text-ink-600">If you have any questions about this privacy policy, please contact us at:</p>
              <div className="card mt-4 p-5 text-sm leading-relaxed">
                <p><strong>Email: </strong><a className="font-semibold text-royal hover:underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
                <p className="mt-1"><strong>Address: </strong>{CONTACT.addressOneLine}</p>
              </div>
            </section>
          </article>
        </div>
      </section>
    </>
  )
}
