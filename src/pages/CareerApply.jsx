import { Link, useLocation } from 'react-router-dom'
import { Briefcase, CheckCircle } from 'lucide-react'
import DemoForm from '../components/DemoForm'
import { PageHero } from '../components/Section'
import { JOBS } from '../data/siteContent'

const FIELDS = [
  { name: 'position', label: 'Position', type: 'select', required: true, requiredMsg: 'Please select a position', placeholder: 'Select a position', options: JOBS.map((j) => j.title), span: 1 },
  { name: 'totalExperienceYears', label: 'Total Experience (years)', type: 'number', min: 0, step: 0.1, required: true, requiredMsg: 'Total experience is required', invalidMsg: 'Enter a valid number', placeholder: 'e.g., 4.5', span: 1 },
  { name: 'fullName', label: 'Full Name', required: true, requiredMsg: 'Full name is required', placeholder: 'Your full name', autoComplete: 'name', span: 1 },
  { name: 'email', label: 'Email', type: 'email', required: true, requiredMsg: 'Email is required', placeholder: 'you@example.com', autoComplete: 'email', span: 1 },
  { name: 'phone', label: 'Phone', type: 'tel', required: true, requiredMsg: 'Phone is required', placeholder: 'Your phone number', autoComplete: 'tel', span: 1 },
  { name: 'currentlyWorking', label: 'Currently Working?', type: 'select', placeholder: 'Select', options: ['No', 'Yes'], span: 1 },
  { name: 'currentCompany', label: 'Current Company', required: true, requiredMsg: 'Company name is required', placeholder: 'Company name', span: 2, showIf: (v) => v.currentlyWorking === 'Yes' },
  { name: 'currentSalary', label: 'Current Salary (CTC)', type: 'number', min: 0, step: 0.01, required: true, requiredMsg: 'Current salary is required', invalidMsg: 'Enter a valid amount', placeholder: 'e.g., 8.5', span: 1 },
  { name: 'expectedSalary', label: 'Expected Salary (CTC)', type: 'number', min: 0, step: 0.01, required: true, requiredMsg: 'Expected salary is required', invalidMsg: 'Enter a valid amount', placeholder: 'e.g., 12', span: 1 },
  { name: 'noticePeriod', label: 'Notice Period', placeholder: 'e.g., 30 days', span: 2 },
  { name: 'resume', label: 'Resume (PDF/DOC/DOCX, max 5MB)', type: 'file', required: true, requiredMsg: 'Resume is required', accept: '.pdf,.doc,.docx', maxMB: 5, sizeMsg: 'Max file size is 5MB', typeMsg: 'Allowed types: PDF, DOC, DOCX' },
  { name: 'message', label: 'Cover Letter / Message', type: 'textarea', rows: 4, placeholder: 'Tell us about your relevant experience and results.' },
]

export default function CareerApply() {
  const { state } = useLocation()
  const role = state?.role || ''
  return (
    <>
      <PageHero eyebrow="Full Application" title="Apply for a Position" intro="Fill in all required fields and upload your resume." crumbs={[{ label: 'Career', to: '/career/career-openings' }, { label: 'Apply' }]} />
      <section className="bg-white pb-16 pt-4 sm:pb-20">
        <div className="container-x max-w-4xl">
          <div className="relative pb-3 pr-3">
            <div className="absolute inset-0 left-3 top-3 rounded-md border border-royal-200 bg-royal-50" aria-hidden="true" />
            <div className="card card-flat relative border-royal p-6 sm:p-8">
              <DemoForm
                key={role}
                fields={FIELDS}
                initial={{ position: role, currentlyWorking: 'No' }}
                submitLabel="Submit Application"
                eventName="apply_full_submit"
                mailSubject={`Application${role ? `: ${role}` : ''}`}
                successTitle="Application checked. Nothing was sent."
                extraActions={<Link to="/career/career-openings" className="btn btn-ghost">Cancel</Link>}
              />
              <p className="mt-6 flex gap-3 text-sm text-ink-600">
                <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                <span>We only use your data for recruitment and do not share it externally.</span>
              </p>
              <p className="mt-3 flex gap-3 text-sm text-ink-600">
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                <span>Tip: Attach a portfolio or case studies with quantified results for faster review.</span>
              </p>
              <p className="mt-3 text-xs text-ink-600">This form is a front-end demo: your details and resume are not uploaded. After checking, you get a prefilled email to send.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
