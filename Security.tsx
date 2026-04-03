import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Lock, Shield, Key, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface SecurityProps {
  className?: string;
}

export default function Security({ className = '' }: SecurityProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const leftImageRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const iconsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(
        leftImageRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        rightCardRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.08
      );

      // Icons stagger
      const icons = iconsRef.current?.children;
      if (icons) {
        scrollTl.fromTo(
          icons,
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, stagger: 0.03, ease: 'back.out(1.4)' },
          0.18
        );
      }

      // SETTLE (30% - 70%)

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        leftImageRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        rightCardRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const securityFeatures = [
    { icon: Lock, label: '256-bit TLS' },
    { icon: Shield, label: 'SOC 2 Type II' },
    { icon: Key, label: 'GDPR-ready' },
  ];

  return (
    <section
      ref={sectionRef}
      className={`section-pinned bg-[#0B0D10] ${className}`}
    >
      {/* Left Image Card */}
      <div
        ref={leftImageRef}
        className="absolute card-image"
        style={{
          left: '6vw',
          top: '18vh',
          width: '42vw',
          height: '64vh',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1514565131-fce0801e5785?w=1200&q=80"
          alt="Night city"
          className="w-full h-full object-cover"
          style={{
            filter: 'saturate(0.65) brightness(0.85) contrast(1.1)',
          }}
        />
      </div>

      {/* Right Security Card */}
      <div
        ref={rightCardRef}
        className="absolute card-dark p-8 lg:p-12 flex flex-col justify-center"
        style={{
          left: '54vw',
          top: '18vh',
          width: '40vw',
          height: '64vh',
        }}
      >
        <h2
          className="font-display font-bold text-[#F5F7FF] uppercase leading-tight"
          style={{ fontSize: 'clamp(22px, 3vw, 44px)' }}
        >
          BUILT TO
          <br />
          KEEP YOU
          <br />
          SAFE
        </h2>
        <p className="text-[#A7B0C8] mt-6 text-sm lg:text-base max-w-[90%]">
          Encryption in transit and at rest. Read-only connections. Regular
          audits.
        </p>

        {/* Security Icons */}
        <div
          ref={iconsRef}
          className="flex gap-6 mt-10"
        >
          {securityFeatures.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-3 animate-float"
              style={{ animationDelay: `${index * 0.3}s` }}
            >
              <div className="w-14 h-14 rounded-full bg-mint/10 flex items-center justify-center">
                <feature.icon size={24} className="text-mint" />
              </div>
              <span className="text-[#F5F7FF] text-xs font-mono uppercase tracking-wider">
                {feature.label}
              </span>
            </div>
          ))}
        </div>

        <button className="flex items-center gap-2 text-mint mt-10 hover:underline w-fit">
          Read our security page
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}
