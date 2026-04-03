import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FeaturesMosaicProps {
  className?: string;
}

export default function FeaturesMosaic({ className = '' }: FeaturesMosaicProps) {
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
          end: '+=140%',
          pin: true,
          scrub: 0.7,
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
        { x: '-55vw', y: '30vh', opacity: 0 },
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
        { scale: 0, rotation: -12, opacity: 0 },
        { scale: 1, rotation: 0, opacity: 1, ease: 'back.out(1.4)' },
        0.18
      );

      // SETTLE (30% - 70%) - hold positions

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        topLeftRef.current,
        { x: 0, opacity: 1 },
        { x: '-20vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        topRightRef.current,
        { x: 0, opacity: 1 },
        { x: '20vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bottomLeftRef.current,
        { x: 0, y: 0, opacity: 1 },
        { x: '-20vw', y: '10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bottomRightRef.current,
        { x: 0, y: 0, opacity: 1 },
        { x: '20vw', y: '10vh', opacity: 0, ease: 'power2.in' },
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
      id="features"
      className={`section-pinned bg-[#0B0D10] ${className}`}
    >
      {/* Top Left Feature Card */}
      <div
        ref={topLeftRef}
        className="absolute card-dark p-8 lg:p-10 flex flex-col justify-center"
        style={{
          left: '6vw',
          top: '10vh',
          width: '40vw',
          height: '34vh',
        }}
      >
        <h3
          className="font-display font-bold text-[#F5F7FF] uppercase leading-tight"
          style={{ fontSize: 'clamp(20px, 2.5vw, 36px)' }}
        >
          CHARGEBACK
          <br />
          AUTOPILOT
        </h3>
        <p className="text-[#A7B0C8] mt-4 text-sm lg:text-base max-w-[90%]">
          Turn disputes into drafted responses with evidence and policy
          citations—ready to send.
        </p>
        <div className="micro-label mt-6 text-mint">
          Auto-draft • Evidence kit • Timeline builder
        </div>
      </div>

      {/* Top Right Image Card */}
      <div
        ref={topRightRef}
        className="absolute card-image"
        style={{
          left: '48vw',
          top: '10vh',
          width: '46vw',
          height: '34vh',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80"
          alt="City rooftop"
          className="w-full h-full object-cover"
          style={{
            filter: 'saturate(0.65) brightness(0.85) contrast(1.1)',
          }}
        />
      </div>

      {/* Bottom Left Image Card */}
      <div
        ref={bottomLeftRef}
        className="absolute card-image"
        style={{
          left: '6vw',
          top: '50vh',
          width: '44vw',
          height: '40vh',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1200&q=80"
          alt="Workspace"
          className="w-full h-full object-cover"
          style={{
            filter: 'saturate(0.65) brightness(0.9) contrast(1.1)',
          }}
        />
      </div>

      {/* Bottom Right Feature Card */}
      <div
        ref={bottomRightRef}
        className="absolute card-dark p-8 lg:p-10 flex flex-col justify-center"
        style={{
          left: '52vw',
          top: '50vh',
          width: '42vw',
          height: '40vh',
        }}
      >
        <h3
          className="font-display font-bold text-[#F5F7FF] uppercase leading-tight"
          style={{ fontSize: 'clamp(20px, 2.5vw, 36px)' }}
        >
          SUBSCRIPTION
          <br />& CONTRACT AUDIT
        </h3>
        <p className="text-[#A7B0C8] mt-4 text-sm lg:text-base max-w-[90%]">
          Detect recurring waste, hidden fees, and risky contract terms before
          they renew.
        </p>
        <div className="micro-label mt-6 text-mint">
          Subscription map • Risk alerts • Renewal tracker
        </div>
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
          style={{ fontSize: 'clamp(14px, 1.5vw, 20px)' }}
        >
          4 TOOLS
        </span>
      </div>
    </section>
  );
}
