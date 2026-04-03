import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FAQProps {
  className?: string;
}

export default function FAQ({ className = '' }: FAQProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            end: 'top 60%',
            scrub: 1,
          },
        }
      );

      // FAQ items animation
      itemsRef.current.forEach((item) => {
        if (!item) return;
        gsap.fromTo(
          item,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              end: 'top 70%',
              scrub: 1,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const faqs = [
    {
      question: 'Is my data safe?',
      answer:
        'Yes. Bank-grade encryption, read-only access, and no data sold. We use 256-bit TLS encryption and never store your bank credentials.',
    },
    {
      question: 'How long does setup take?',
      answer:
        "Most teams are connected in under 5 minutes. Just link your accounts and we'll start analyzing immediately.",
    },
    {
      question: 'Can I cancel anytime?',
      answer:
        'Absolutely. No contracts, no setup fees. You can cancel or downgrade at any time with no penalties.',
    },
    {
      question: 'Do you store bank credentials?',
      answer:
        'No. We use secure tokens via Plaid to connect to your accounts. Your credentials are never stored on our servers.',
    },
    {
      question: 'What if I need help?',
      answer:
        'Email support for all plans; priority chat on Business. Our team typically responds within 24 hours.',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="faq"
      className={`relative bg-[#0B0D10] py-20 lg:py-28 ${className}`}
    >
      <div className="px-6 lg:px-[6vw]">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-lg mx-auto mb-12 lg:mb-16">
          <h2
            className="font-display font-bold text-[#F5F7FF] uppercase"
            style={{ fontSize: 'clamp(28px, 4vw, 56px)' }}
          >
            QUESTIONS? ANSWERS.
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              ref={(el) => { itemsRef.current[index] = el; }}
              className="card-dark overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 lg:p-8 text-left"
              >
                <span className="font-display font-medium text-[#F5F7FF] text-base lg:text-lg pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  size={24}
                  className={`text-mint flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-48' : 'max-h-0'
                }`}
              >
                <p className="px-6 lg:px-8 pb-6 lg:pb-8 text-[#A7B0C8] text-sm lg:text-base">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
