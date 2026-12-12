import { useLayoutEffect, useRef, useState } from 'react'
import './CardApplication.css'

type Question = {
  label: string
  prompt: string
  options?: string[]
  type?: 'email' | 'number' | 'text'
  placeholder?: string
  pattern?: string
}

const questions: Question[] = [
  { label: 'Card finish', prompt: 'Which finish would you like?', options: ['Black steel', 'Sage', 'Silver'] },
  { label: 'Full name', prompt: 'What’s your full legal name?', placeholder: 'Alex Morgan', pattern: '.*\\S.*' },
  { label: 'Email', prompt: 'What’s your email address?', type: 'email', placeholder: 'alex@example.com' },
  { label: 'Postal code', prompt: 'What’s your Canadian postal code?', placeholder: 'M5V 2T6', pattern: '[A-Za-z][0-9][A-Za-z] ?[0-9][A-Za-z][0-9]' },
  { label: 'Employment', prompt: 'What’s your employment status?', options: ['Employed', 'Self-employed', 'Student', 'Retired', 'Not employed', 'Other'] },
  { label: 'Annual income', prompt: 'What’s your annual income before tax?', type: 'number', placeholder: '65,000' },
  { label: 'Housing', prompt: 'What’s your housing situation?', options: ['I rent', 'I own', 'I live with family', 'Other'] },
  { label: 'Monthly housing costs', prompt: 'How much do you pay for housing each month?', type: 'number', placeholder: '1,500' },
]

export default function CardApplication({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const question = questions[step]
  const lastQuestion = step === questions.length - 1

  useLayoutEffect(() => {
    const node = dialog.current!
    node.showModal()
    return () => node.close()
  }, [])

  useLayoutEffect(() => {
    const node = dialog.current!
    node.scrollTop = 0
    const focus = node.querySelector('input') ?? node.querySelector('h2')
    focus?.focus({ preventScroll: true })
  }, [step])

  function advance(value: string) {
    const next = [...answers]
    next[step] = value.trim()
    setAnswers(lastQuestion ? [] : next)
    setStep(step + 1)
  }

  return (
    <dialog ref={dialog} className="application" aria-labelledby="application-title" onCancel={onClose}>
      <div className="application-bar">
        <span>AXIA &nbsp; / &nbsp; Card application demo</span>
        <button type="button" onClick={onClose} aria-label="Close and clear answers">×</button>
      </div>
      <progress aria-label="Application progress" max={questions.length} value={step} />
      <div className={question ? 'application-body' : 'application-body application-thanks'} key={step}>
        {question ? <small>Question {step + 1} of {questions.length}</small> : (
          <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="5" y="10" width="38" height="28" rx="5" />
            <path d="m7 13 14 12q3 2 6 0l14-12" />
          </svg>
        )}
        <h2 id="application-title" tabIndex={-1}>
          {question?.prompt ?? 'Thank you for applying for an AXIA card.'}
        </h2>
        {question ? (
          <form autoComplete="off" onSubmit={event => {
            event.preventDefault()
            const data = new FormData(event.currentTarget)
            advance(String(data.get('answer')))
          }}>
            {question.options ? (
              <div className="application-options">
                {question.options.map((option, i) => (
                  <button type="button" key={option} aria-pressed={answers[step] === option}
                    onClick={() => advance(option)}>
                    {step === 0 && <i style={{ background: ['#232426', '#8ca894', '#d3d4d7'][i] }} />}
                    {option}
                  </button>
                ))}
              </div>
            ) : (
              <>
                <label className="application-field">
                  {question.type === 'number' && 'CAD $'}
                  <input name="answer" aria-labelledby="application-title" required type={question.type ?? 'text'}
                    pattern={question.pattern} defaultValue={answers[step]} placeholder={question.placeholder}
                    min="0" max="999999999" maxLength={120} inputMode={question.type === 'number' ? 'numeric' : undefined} />
                </label>
                <button className="cta" type="submit">{lastQuestion ? 'Finish' : 'Continue'} →</button>
              </>
            )}
          </form>
        ) : (
          <>
            <p>We’ll review your application and email you to let you know whether you’re eligible.</p>
            <button className="cta" onClick={onClose}>Back to AXIA</button>
            <small>This demo cleared your answers. No application or email was sent.</small>
          </>
        )}
        {question && (
          <div className="application-foot">
            <button onClick={() => step ? setStep(step - 1) : onClose()}>← Back</button>
            <p>Use sample details. Answers stay in this tab and clear when you finish or close. No credit check.</p>
          </div>
        )}
      </div>
    </dialog>
  )
}
