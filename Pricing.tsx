import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface PricingProps {
  className?: string;
}

export default function Pricing({ className = '' }: PricingProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);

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

      // Card animations with stagger
      const cards = [card1Ref.current, card2Ref.current, card3Ref.current];
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: '8vh', opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'top 65%',
              scrub: 1,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const plans = [
    {
      ref: card1Ref,
      name: 'Starter',
      price: '$0',
      period: '/mo',
      description: 'Connect accounts • Read-only insights • 3 disputes/mo',
      features: ['Bank connections', 'Basic analytics', '3 chargebacks/month', 'Email support'],
      cta: 'Start free',
      recommended: false,
    },
    {
      ref: card2Ref,
      name: 'Growth',
      price: '$29',
      period: '/mo',
      description: 'Unlimited disputes • Subscription cleanup • Contract alerts',
      features: [
        'Everything in Starter',
        'Unlimited chargebacks',
        'Subscription audit',
        'Contract analysis',
        'Priority support',
      ],
      cta: 'Start free trial',
      recommended: true,
    },
    {
      ref: card3Ref,
      name: 'Business',
      price: '$79',
      period: '/mo',
      description: 'Multi-user • Priority support • Custom workflows',
      features: [
        'Everything in Growth',
        'Unlimited team members',
        'Custom integrations',
        'Dedicated account manager',
        'SLA guarantee',
      ],
      cta: 'Contact sales',
      recommended: false,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className={`relative bg-[#0B0D10] py-20 lg:py-28 ${className}`}
    >
      <div className="px-6 lg:px-[6vw]">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-lg mx-auto mb-12 lg:mb-16">
          <h2
            className="font-display font-bold text-[#F5F7FF] uppercase"
            style={{ fontSize: 'clamp(28px, 4vw, 56px)' }}
          >
            SIMPLE PLANS
          </h2>
          <p className="text-[#A7B0C8] mt-4 text-base lg:text-lg">
            Start free. Upgrade when you're ready to automate.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-[2.2vw] max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              ref={plan.ref}
              className={`card-dark p-8 lg:p-10 flex flex-col ${
                plan.recommended ? 'border-t-[3px] border-mint' : ''
              }`}
            >
              {plan.recommended && (
                <span className="micro-label text-mint mb-4">RECOMMENDED</span>
              )}
              <h3 className="font-display font-bold text-[#F5F7FF] text-xl">
                {plan.name}
              </h3>
              <div className="flex items-baseline mt-2">
                <span
                  className="font-display font-bold text-[#F5F7FF]"
                  style={{ fontSize: 'clamp(32px, 3vw, 48px)' }}
                >
                  {plan.price}
                </span>
                <span className="text-[#A7B0C8] ml-1">{plan.period}</span>
              </div>
              <p className="text-[#A7B0C8] text-sm mt-3">{plan.description}</p>

              <ul className="mt-6 space-y-3 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check size={18} className="text-mint flex-shrink-0" />
                    <span className="text-[#F5F7FF] text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`mt-8 flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-medium transition-all ${
                  plan.recommended
                    ? 'bg-mint text-[#0B0D10] hover:shadow-lg hover:shadow-mint/20'
                    : 'bg-white/10 text-[#F5F7FF] hover:bg-white/15'
                }`}
              >
                {plan.cta}
                <ArrowRight size={18} />
              </button>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-[#A7B0C8] text-sm mt-10">
          No setup fees. Cancel anytime.
        </p>
      </div>
    </section>
  );
}
