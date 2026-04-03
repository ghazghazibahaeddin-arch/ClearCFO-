import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link2, Search, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HowItWorksProps {
  className?: string;
}

export default function HowItWorks({ className = '' }: HowItWorksProps) {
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
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            end: 'top 55%',
            scrub: 1,
          },
        }
      );

      // Card 1
      gsap.fromTo(
        card1Ref.current,
        { x: '-8vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card1Ref.current,
            start: 'top 85%',
            end: 'top 65%',
            scrub: 1,
          },
        }
      );

      // Card 2
      gsap.fromTo(
        card2Ref.current,
        { y: '6vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card2Ref.current,
            start: 'top 85%',
            end: 'top 65%',
            scrub: 1,
          },
        }
      );

      // Card 3
      gsap.fromTo(
        card3Ref.current,
        { x: '8vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card3Ref.current,
            start: 'top 85%',
            end: 'top 65%',
            scrub: 1,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const steps = [
    {
      ref: card1Ref,
      number: '01',
      title: 'Connect',
      description: 'Link banks, cards, and accounting tools in two minutes.',
      icon: Link2,
    },
    {
      ref: card2Ref,
      number: '02',
      title: 'Detect',
      description: 'We surface hidden fees, duplicates, and risky renewals.',
      icon: Search,
    },
    {
      ref: card3Ref,
      number: '03',
      title: 'Act',
      description: 'Approve changes. We cancel, dispute, and document everything.',
      icon: CheckCircle,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className={`relative bg-lavender py-20 lg:py-28 ${className}`}
    >
      <div className="px-6 lg:px-[6vw]">
        {/* Header */}
        <div ref={headerRef} className="max-w-[46vw] mb-12 lg:mb-16">
          <h2
            className="font-display font-bold text-[#F5F7FF] uppercase leading-tight"
            style={{ fontSize: 'clamp(28px, 4vw, 56px)' }}
          >
            FROM CHAOS
            <br />
            TO CLARITY
          </h2>
          <p className="text-[#E8E5FF] mt-4 text-base lg:text-lg max-w-md">
            Connect your accounts. ClearCFO reads, organizes, and acts—so you
            don't have to.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-[2.2vw]">
          {steps.map((step, index) => (
            <div
              key={index}
              ref={step.ref}
              className="card-dark p-8 lg:p-10"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-mint/20 flex items-center justify-center">
                  <step.icon size={24} className="text-mint" />
                </div>
                <span className="font-mono text-mint text-sm">{step.number}</span>
              </div>
              <h3 className="font-display font-bold text-[#F5F7FF] text-xl lg:text-2xl mb-3">
                {step.title}
              </h3>
              <p className="text-[#A7B0C8] text-sm lg:text-base">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
