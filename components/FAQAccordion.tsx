'use client'

import { useState } from 'react'
import { FAQ_ITEMS } from '@/lib/content'

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="space-y-3">
      {FAQ_ITEMS.map((item, i) => (
        <div
          key={i}
          className="rounded-2xl bg-white border border-luma-gray-100 overflow-hidden transition-shadow duration-300 hover:shadow-sm"
        >
          <button
            className="w-full flex items-center justify-between p-5 md:p-6 text-left group"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            <span className="font-body text-[15px] font-medium text-luma-black pr-6 leading-snug">
              {item.q}
            </span>
            <span
              className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full border transition-all duration-300 ${
                openIndex === i
                  ? 'border-luma-red/20 bg-luma-red/5 rotate-45'
                  : 'border-luma-gray-200 group-hover:border-luma-gray-300'
              }`}
            >
              <svg
                className={`w-3.5 h-3.5 transition-colors ${
                  openIndex === i ? 'text-luma-red' : 'text-luma-gray-400'
                }`}
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </span>
          </button>

          <div className={`faq-answer ${openIndex === i ? 'open' : ''}`}>
            <div>
              <p className="px-5 md:px-6 pb-5 md:pb-6 font-body text-sm text-luma-gray-500 leading-relaxed">
                {item.a}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
