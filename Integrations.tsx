import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface IntegrationsProps {
  className?: string;
}

export default function Integrations({ className = '' }: IntegrationsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const topLeftRef = useRef<HTMLDivElement>(null);
  const topRightRef = useRef<HTMLDivElement>(null);
  const bottomLeftRef = useRef<HTMLDivElement>(null);
  const bottomRightRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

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
        topLeftRef.current,
        { x: '-55vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        topRightRef.current,
        { x: '55vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.06
      );

      scrollTl.fromTo(
        bottomLeftRef.current,
        { x: '-55vw', y: '20vh', opacity: 0 },
        { x: 0, y: 0, opacity: 1, ease: 'none' },
        0.1
      );

      scrollTl.fromTo(
        bottomRightRef.current,
        { x: '55vw', y: '20vh', opacity: 0 },
        { x: 0, y: 0, opacity: 1, ease: 'none' },
        0.12
      );

      scrollTl.fromTo(
        badgeRef.current,
        { scale: 0, rotation: -10, opacity: 0 },
        { scale: 1, rotation: 0, opacity: 1, ease: 'back.out(1.4)' },
        0.18
      );

      // SETTLE (30% - 70%)

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        topLeftRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        topRightRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bottomLeftRef.current,
        { x: 0, y: 0, opacity: 1 },
        { x: '-18vw', y: '10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bottomRightRef.current,
        { x: 0, y: 0, opacity: 1 },
        { x: '18vw', y: '10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        badgeRef.current,
        { scale: 1, opacity: 1 },
        { scale: 0.85, opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`section-pinned bg-[#0B0D10] ${className}`}
    >
      {/* Top Left Image Card */}
      <div
        ref={topLeftRef}
        className="absolute card-image"
        style={{
          left: '6vw',
          top: '10vh',
          width: '44vw',
          height: '34vh',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=80"
          alt="City skyline"
          className="w-full h-full object-cover"
          style={{
            filter: 'saturate(0.65) brightness(0.85) contrast(1.1)',
          }}
        />
      </div>

      {/* Top Right Integrations Card */}
      <div
        ref={topRightRef}
        className="absolute card-dark p-8 lg:p-10 flex flex-col justify-center"
        style={{
          left: '52vw',
          top: '10vh',
          width: '42vw',
          height: '34vh',
        }}
      >
        <h3
          className="font-display font-bold text-[#F5F7FF] uppercase leading-tight"
          style={{ fontSize: 'clamp(20px, 2.5vw, 36px)' }}
        >
          BANKS
          <br />& CARDS
        </h3>
        <p className="text-[#A7B0C8] mt-4 text-sm lg:text-base max-w-[90%]">
          Secure connections to major banks and card issuers.
        </p>
        <div className="micro-label mt-6 text-mint">
          Plaid • Stripe • Wise • Mercury
        </div>
      </div>

      {/* Bottom Left Integrations Card */}
      <div
        ref={bottomLeftRef}
        className="absolute card-dark p-8 lg:p-10 flex flex-col justify-center"
        style={{
          left: '6vw',
          top: '50vh',
          width: '40vw',
          height: '40vh',
        }}
      >
        <h3
          className="font-display font-bold text-[#F5F7FF] uppercase leading-tight"
          style={{ fontSize: 'clamp(20px, 2.5vw, 36px)' }}
        >
          ACCOUNTING
          <br />& TAX
        </h3>
        <p className="text-[#A7B0C8] mt-4 text-sm lg:text-base max-w-[90%]">
          Sync bills, receipts, and reconciliation automatically.
        </p>
        <div className="micro-label mt-6 text-mint">
          QuickBooks • Xero • Wave • Bench
        </div>
      </div>

      {/* Bottom Right Image Card */}
      <div
        ref={bottomRightRef}
        className="absolute card-image"
        style={{
          left: '48vw',
          top: '50vh',
          width: '46vw',
          height: '40vh',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=1200&q=80"
          alt="Workspace"
          className="w-full h-full object-cover"
          style={{
            filter: 'saturate(0.65) brightness(0.9) contrast(1.1)',
          }}
        />
      </div>

      {/* Center Mint Badge */}
      <div
        ref={badgeRef}
        className="absolute bg-mint rounded-full flex flex-col items-center justify-center animate-float"
        style={{
          left: '46vw',
          top: '42vh',
          width: '8vw',
          height: '8vw',
          minWidth: '72px',
          minHeight: '72px',
        }}
      >
        <span
          className="font-display font-bold text-[#0B0D10]"
          style={{ fontSize: 'clamp(18px, 2vw, 28px)' }}
        >
          20+
        </span>
        <span
          className="text-[#0B0D10] text-xs uppercase tracking-wider"
          style={{ fontSize: 'clamp(8px, 0.8vw, 11px)' }}
        >
          integrations
        </span>
      </div>
    </section>
  );
}
