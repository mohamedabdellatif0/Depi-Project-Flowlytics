
import { useState } from 'react'
import Header from '../../components/layout/Header'
import { ChevronDown, ChevronUp, Mail } from 'lucide-react'

// ==================================================
// 1. FAQ DATA
// ==================================================

// Questions and answers displayed in the FAQ card.

const faqs = [
  {
    question: 'How do I add team members?',
    answer:
      'Go to the Team Members page, click Add Team Member, enter the member\'s details, and send an invitation.',
  },
  {
    question: 'How can I track project progress?',
    answer:
      'Go to the Projects page, select a project, and check its progress, status, and completed tasks.',
  },
  {
    question: 'How do I assign tasks to team members?',
    answer:
      'Open the Tasks page, create or select a task, choose a team member, and save your changes.',
  },
  {
    question: 'How do I reset my password?',
    answer:
      'Go to Settings, open the Change Password section, enter your current password and new password, then click Update Password.',
  },
]


// ==================================================
// 2. HELP & SUPPORT COMPONENT
// ==================================================

export default function HelpSupport() {

  // ------------------------------------------------
  // 2.1 FAQ STATE
  // ------------------------------------------------

  // The first question is open by default.
  const [openFAQ, setOpenFAQ] = useState(0)

  // ------------------------------------------------
  // 2.2 FAQ HANDLER
  // ------------------------------------------------

  // Open the selected question or close it if already open.
  const handleFAQToggle = (index) => {
    setOpenFAQ((prev) => (prev === index ? null : index))
  }

  // ------------------------------------------------
  // 2.3 EMAIL SUPPORT HANDLER
  // ------------------------------------------------

  // Open the user's email application.
  const handleSendEmail = () => {
    window.location.href = 'mailto:helloconfidence@gmail.com'
  }

  // ==================================================
  // 3. PAGE UI (JSX)
  // ==================================================

  return (
    <>
      {/* ==========================================
          HEADER
      ========================================== */}

      <Header
        title="Help & Support"
        subtitle="Get help and find answers to your questions"
      />

      {/* ==========================================
          PAGE TITLE
      ========================================== */}

      <div className="mb-6 text-center">

        <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
          Help & Support
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Manage your account and application preferences
        </p>

      </div>

      {/* ==========================================
          MAIN CONTENT
      ========================================== */}

      {/* FAQ Card + Email Support Card */}
         <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_290px]">
        {/* ========================================
            SECTION 1: FAQ CARD
        ======================================== */}

        <section className="min-w-0 rounded-2xl border border-line bg-white p-4 shadow-sm">

          {/* FAQ Title */}
          <h2 className="mb-5 text-base font-semibold text-slate-900">
            Frequently Asked Questions
          </h2>

          {/* FAQ Questions */}
          <div className="space-y-3">

            {faqs.map((faq, index) => (

              <div
                key={faq.question}
                className="overflow-hidden rounded-xl border border-line bg-white"
              >

                {/* Question Button */}
                <button
                  type="button"
                  aria-expanded={openFAQ === index}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() => handleFAQToggle(index)}
                  className="flex w-full items-center justify-between gap-4 px-3 py-3 text-left transition-colors duration-200 hover:bg-slate-50"
                >

                  <span className="text-[13px] font-medium text-slate-900">
                    {faq.question}
                  </span>

                  {openFAQ === index ? (
                    <ChevronUp
                      size={17}
                      className="shrink-0 text-slate-500"
                    />
                  ) : (
                    <ChevronDown
                      size={17}
                      className="shrink-0 text-slate-500"
                    />
                  )}

                </button>

                {/* FAQ Answer */}
                {openFAQ === index && (
                  <div
                    id={`faq-answer-${index}`}
                    className="px-3 pb-3"
                  >
                    <p className="text-xs leading-relaxed text-slate-500">
                      {faq.answer}
                    </p>
                  </div>
                )}

              </div>

            ))}

          </div>

        </section>

        {/* ========================================
            SECTION 2: EMAIL SUPPORT CARD
        ======================================== */}

           <section className="flex min-h-[300px] flex-col rounded-2xl bg-primary p-4 text-white shadow-sm">
          {/* Card Header */}
          <div className="flex items-start gap-3">

            {/* Email Icon */}
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-primary">
              <Mail size={19} />
            </div>

            {/* Title & Description */}
            <div>
              <h2 className="text-lg font-semibold text-white">
                Email Support
              </h2>

              <p className="mt-1 text-xs leading-relaxed text-blue-50">
                Still stuck? Drop us a line and we'll sort it out together.
              </p>
            </div>

          </div>

          {/* Support Details */}
          <div className="mt-10 lg:mt-auto">

            <p className="break-all text-sm font-semibold text-white">
              helloconfidence@gmail.com
            </p>

            <p className="mt-2 text-xs text-blue-50">
              Response within 24 hours
            </p>

            {/* Send Email Button */}
            <button
              type="button"
              onClick={handleSendEmail}
              className="mt-5 h-10 w-full rounded-xl bg-white text-sm font-medium text-primary shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-lg active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              Send Email
            </button>

          </div>

        </section>

      </div>
    </>
  )
}
