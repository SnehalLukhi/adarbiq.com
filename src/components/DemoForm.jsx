import { useState } from 'react'
import { AlertCircle, CheckCircle2, Mail, RotateCcw, Send } from 'lucide-react'
import { track } from '../utils/tracking'
import { CONTACT } from '../data/siteContent'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function emptyValues(fields, initial = {}) {
  const v = {}
  fields.forEach((f) => {
    v[f.name] = f.type === 'checkboxes' ? [] : f.type === 'file' ? null : (initial[f.name] ?? '')
  })
  return v
}

function validateField(f, value) {
  const empty = f.type === 'checkboxes' ? value.length === 0 : f.type === 'file' ? !value : !String(value).trim()
  if (f.required && empty) return f.requiredMsg || (f.type === 'select' ? `Choose ${f.label.toLowerCase()}` : `${f.label} is required`)
  if (empty) return ''
  if (f.type === 'number' && Number.isNaN(Number(value))) return f.invalidMsg || 'Enter a valid number'
  if (f.type === 'email' && !EMAIL_RE.test(value)) return 'Enter a valid email address'
  if (f.type === 'url' && !/^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/i.test(value.trim())) return 'Enter a valid website, e.g. example.com'
  if (f.type === 'tel' && !/^[+()\d\s.-]{6,20}$/.test(value.trim())) return 'Enter a valid phone number'
  if (f.minLength && String(value).trim().length < f.minLength) return `Please write at least ${f.minLength} characters`
  return ''
}

/**
 * Client-side only form. Validates, then shows an honest confirmation: nothing is
 * sent to any server. Offers a prefilled mailto link as the real way to reach us.
 */
export default function DemoForm({ fields: allFields, initial, submitLabel = 'Submit', eventName = 'form_submit', mailSubject = 'Enquiry from adarbiq.com', successTitle = 'Form checked. Nothing was sent.', extraActions, children }) {
  const fields0 = allFields
  const [values, setValues] = useState(() => emptyValues(fields0, initial))
  // Fields may declare showIf(values) to appear only when relevant (for example a company name when currently employed).
  const fields = fields0.filter((f) => !f.showIf || f.showIf(values))
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const set = (name, val) => {
    setValues((p) => ({ ...p, [name]: val }))
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }))
  }

  const onFile = (f, file) => {
    if (!file) return set(f.name, null)
    const maxMB = f.maxMB || 5
    if (file.size > maxMB * 1024 * 1024) {
      set(f.name, null)
      setErrors((p) => ({ ...p, [f.name]: f.sizeMsg || `File is larger than ${maxMB}MB` }))
      return
    }
    if (f.accept && !f.accept.split(',').some((ext) => file.name.toLowerCase().endsWith(ext.trim()))) {
      set(f.name, null)
      setErrors((p) => ({ ...p, [f.name]: f.typeMsg || `Allowed types: ${f.accept}` }))
      return
    }
    set(f.name, file)
  }

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    fields.forEach((f) => {
      const msg = validateField(f, values[f.name])
      if (msg) next[f.name] = msg
    })
    setErrors(next)
    if (Object.keys(next).length) {
      const first = fields.find((f) => next[f.name])
      const el = document.getElementById(`f-${first.name}`)
      if (el) el.focus()
      return
    }
    track(eventName, { demo: true })
    setDone(true)
  }

  const reset = () => {
    setValues(emptyValues(fields0, initial))
    setErrors({})
    setDone(false)
  }

  const summary = fields
    .map((f) => {
      const v = values[f.name]
      const text = f.type === 'checkboxes' ? v.join(', ') : f.type === 'file' ? (v ? v.name : '') : String(v).trim()
      return text ? `${f.label}: ${text}` : null
    })
    .filter(Boolean)

  if (done) {
    const body = encodeURIComponent(summary.join('\n'))
    return (
      <div className="animate-fade-up rounded-md border-2 border-cyan bg-cyan-50 p-6 sm:p-8" role="status">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-royal" />
          <div>
            <h3 className="text-xl font-bold text-ink">{successTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">
              This website is a front-end demo with no server connected, so your details have not been submitted or stored anywhere. To reach Adarbiq, send the summary below by email.
            </p>
          </div>
        </div>
        <dl className="mt-6 divide-y divide-edge rounded-md border border-edge bg-white text-sm">
          {summary.map((line) => {
            const idx = line.indexOf(': ')
            return (
              <div key={line} className="grid gap-1 px-4 py-2.5 sm:grid-cols-[10rem_1fr]">
                <dt className="text-ink-600">{line.slice(0, idx)}</dt>
                <dd className="break-words text-ink">{line.slice(idx + 2)}</dd>
              </div>
            )
          })}
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="btn btn-primary" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(mailSubject)}&body=${body}`}>
            <Mail className="h-4 w-4" /> Email this to {CONTACT.email}
          </a>
          <button type="button" onClick={reset} className="btn btn-ghost">
            <RotateCcw className="h-4 w-4" /> Start again
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => {
          const id = `f-${f.name}`
          const err = errors[f.name]
          const wrap = f.span === 1 ? '' : f.span === 2 || f.type === 'textarea' || f.type === 'checkboxes' ? 'sm:col-span-2' : ''
          const common = {
            id,
            name: f.name,
            'aria-invalid': err ? 'true' : undefined,
            'aria-describedby': err ? `${id}-err` : undefined,
          }
          return (
            <div key={f.name} className={wrap}>
              {f.type !== 'checkboxes' && (
                <label htmlFor={id} className="label">
                  {f.label}
                  {f.required && <span className="text-royal-800"> *</span>}
                </label>
              )}
              {f.type === 'textarea' ? (
                <textarea {...common} rows={f.rows || 5} value={values[f.name]} onChange={(e) => set(f.name, e.target.value)} placeholder={f.placeholder} className={`field ${err ? 'field-error' : ''}`} />
              ) : f.type === 'select' ? (
                <select {...common} value={values[f.name]} onChange={(e) => set(f.name, e.target.value)} className={`field ${err ? 'field-error' : ''}`}>
                  <option value="">{f.placeholder || 'Select'}</option>
                  {f.options.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              ) : f.type === 'checkboxes' ? (
                <fieldset>
                  <legend className="label">{f.label}{f.required && <span className="text-royal-800"> *</span>}</legend>
                  <div className="flex flex-wrap gap-2" id={id} tabIndex={-1}>
                    {f.options.map((o) => {
                      const on = values[f.name].includes(o)
                      return (
                        <label key={o} className={`cursor-pointer rounded-md border px-3.5 py-1.5 text-sm transition ${on ? 'border-royal bg-royal text-white' : 'border-edge bg-white text-ink-600 hover:border-royal-300 hover:text-royal'}`}>
                          <input
                            type="checkbox"
                            className="sr-only"
                            checked={on}
                            onChange={() => set(f.name, on ? values[f.name].filter((x) => x !== o) : [...values[f.name], o])}
                          />
                          {o}
                        </label>
                      )
                    })}
                  </div>
                </fieldset>
              ) : f.type === 'file' ? (
                <input {...common} type="file" accept={f.accept} onChange={(e) => onFile(f, e.target.files?.[0])} className={`field file:mr-3 file:rounded-md file:border-0 file:bg-royal file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white ${err ? 'field-error' : ''}`} />
              ) : (
                <input {...common} type={f.type === 'url' ? 'text' : f.type || 'text'} inputMode={f.type === 'url' ? 'url' : undefined} min={f.min} step={f.step} value={values[f.name]} onChange={(e) => set(f.name, e.target.value)} placeholder={f.placeholder} autoComplete={f.autoComplete} className={`field ${err ? 'field-error' : ''}`} />
              )}
              {f.hint && !err && <p className="mt-1.5 text-xs text-ink-600">{f.hint}</p>}
              {err && (
                <p id={`${id}-err`} className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-royal-800">
                  <AlertCircle className="h-3.5 w-3.5" /> {err}
                </p>
              )}
            </div>
          )
        })}
      </div>
      {children}
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button type="submit" className="btn btn-primary">
          <Send className="h-4 w-4" /> {submitLabel}
        </button>
        {extraActions}
        <p className="text-xs text-ink-600">Demo form: validated in your browser, not sent to a server.</p>
      </div>
    </form>
  )
}
