import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';
import { Reveal } from './Reveal';

export function FaqPage() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <div>
      {/* Page title header */}
      <section className="border-b border-line bg-band py-14 sm:py-18">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.09em] text-pine uppercase">FAQ</p>
          <h1 className="font-display mt-2 text-[clamp(2rem,3.6vw,3rem)] font-semibold text-slate-deep">
            Frequently Asked Questions
          </h1>
        </div>
      </section>

      {/* Accordion Q&A */}
      <section className="bg-surface py-16 sm:py-22">
        <div className="mx-auto max-w-[860px] px-5 sm:px-8">
          <Reveal>
            <div className="divide-y divide-line border-t border-b border-line">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenId((prev) => (prev === item.id ? '' : item.id))}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${item.id}`}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:text-pine cursor-pointer"
                    >
                      <span className="font-display text-lg font-semibold text-slate-deep sm:text-xl">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-ink-muted transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-pine' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-answer-${item.id}`}
                        className="animate-panel-fade pb-7 pr-6 text-[16px] leading-[1.7] text-ink-secondary"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
