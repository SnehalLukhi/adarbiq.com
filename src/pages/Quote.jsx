import QuotePage from '../components/QuotePage'

const FIELDS = [
  { name: 'name', label: 'Your Name', required: true, placeholder: 'Your Name', autoComplete: 'name', span: 1 },
  { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Email', autoComplete: 'email', span: 1 },
  { name: 'website', label: 'Website / App URL', placeholder: 'Website / App URL' },
  { name: 'monthlyBudget', label: 'Estimated Monthly Budget', type: 'select', placeholder: 'Estimated Monthly Budget', options: ['Less than $2k', '$2k - $5k', '$5k - $15k', 'Above $15k'], span: 1 },
  { name: 'goals', label: 'Primary Goal (ROAS, leads, sales)', placeholder: 'Primary Goal (ROAS, leads, sales)', span: 1 },
  { name: 'channels', label: 'Channels of Interest', type: 'checkboxes', options: ['Paid Ads (Google/Meta)', 'SEO', 'CRO/Experimentation', 'Affiliate/Partnerships', 'Analytics/Attribution'] },
  { name: 'message', label: 'Message', type: 'textarea', rows: 5, placeholder: 'Tell us about your audience, product, and current marketing...' },
]

export default function Quote() {
  return (
    <QuotePage
      eyebrow="Free Quote"
      title="Request a Growth Quote"
      intro="Tell us about your digital marketing and monetisation goals. We'll send a tailored plan, timeline, and pricing."
      crumbs={[{ label: 'Quote' }]}
      fields={FIELDS}
      includesTitle="What's included"
      includes={['Account & analytics audit (GA4/GTM)', 'Paid & SEO opportunity sizing', 'CRO test plan with prioritisation', 'Affiliate monetisation roadmap', 'Projected KPIs & timeline']}
      note="We respond within 24 hours. No spam."
      submitLabel="Request Quote"
      eventName="quote_submit"
      mailSubject="Growth quote request"
    />
  )
}
