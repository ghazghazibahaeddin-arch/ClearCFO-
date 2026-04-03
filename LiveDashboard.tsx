import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, TrendingUp, CreditCard, Shield, Bell } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface LiveDashboardProps {
  className?: string;
}

export default function LiveDashboard({ className = '' }: LiveDashboardProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const dashboardContentRef = useRef<HTMLDivElement>(null);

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
        leftCardRef.current,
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

      scrollTl.fromTo(
        dashboardContentRef.current,
        { y: '3vh' },
        { y: 0, ease: 'none' },
        0
      );

      // SETTLE (30% - 70%) - hold

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        leftCardRef.current,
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

  const features = [
    { icon: TrendingUp, text: 'Cash flow timeline' },
    { icon: CreditCard, text: 'Subscription waste meter' },
    { icon: Shield, text: 'Dispute status board' },
    { icon: Bell, text: 'Renewal alerts' },
  ];

  return (
    <section
      ref={sectionRef}
      className={`section-pinned bg-[#0B0D10] ${className}`}
    >
      {/* Left Headline Card */}
      <div
        ref={leftCardRef}
        className="absolute card-dark p-8 lg:p-12 flex flex-col justify-center"
        style={{
          left: '6vw',
          top: '18vh',
          width: '34vw',
          height: '64vh',
        }}
      >
        <h2
          className="font-display font-bold text-[#F5F7FF] uppercase leading-tight"
          style={{ fontSize: 'clamp(22px, 3vw, 44px)' }}
        >
          SEE YOUR
          <br />
          FINANCIAL
          <br />
          HEALTH IN ONE
          <br />
          PLACE
        </h2>
        <p className="text-[#A7B0C8] mt-6 text-sm lg:text-base max-w-[90%]">
          A clean, actionable dashboard: cash flow, subscriptions, disputes, and
          upcoming renewals.
        </p>

        <div className="mt-8 space-y-3">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-3">
              <feature.icon size={18} className="text-mint" />
              <span className="text-[#F5F7FF] text-sm">{feature.text}</span>
            </div>
          ))}
        </div>

        <button className="btn-primary flex items-center gap-2 mt-10 w-fit">
          Explore the dashboard
          <ArrowRight size={18} />
        </button>
      </div>

      {/* Right Dashboard Card */}
      <div
        ref={rightCardRef}
        className="absolute card-dark overflow-hidden"
        style={{
          left: '42vw',
          top: '18vh',
          width: '52vw',
          height: '64vh',
        }}
      >
        {/* Live indicator */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-[#0B0D10]/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
          <span className="w-2 h-2 bg-mint rounded-full animate-pulse" />
          <span className="text-xs text-[#A7B0C8]">Updated 2 min ago</span>
        </div>

        {/* Dashboard Content */}
        <div
          ref={dashboardContentRef}
          className="w-full h-full p-6 lg:p-8 pt-14"
        >
          {/* Mock Dashboard UI */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-xs text-[#A7B0C8] mb-1">Monthly Savings</p>
              <p className="text-2xl font-display font-bold text-mint">$2,847</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-xs text-[#A7B0C8] mb-1">Active Disputes</p>
              <p className="text-2xl font-display font-bold text-[#F5F7FF]">3</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-xs text-[#A7B0C8] mb-1">Subscriptions</p>
              <p className="text-2xl font-display font-bold text-[#F5F7FF]">12</p>
            </div>
          </div>

          {/* Chart Area */}
          <div className="bg-white/5 rounded-xl p-4 mb-4 h-32">
            <p className="text-xs text-[#A7B0C8] mb-2">Cash Flow</p>
            <div className="flex items-end gap-2 h-20">
              {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 95, 70].map(
                (height, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-mint/30 rounded-t"
                    style={{ height: `${height}%` }}
                  />
                )
              )}
            </div>
          </div>

          {/* Subscription List */}
          <div className="bg-white/5 rounded-xl p-4">
            <p className="text-xs text-[#A7B0C8] mb-3">Flagged Subscriptions</p>
            <div className="space-y-2">
              {[
                { name: 'Unused SaaS Tool', cost: '$49/mo', status: 'Cancel' },
                { name: 'Duplicate License', cost: '$29/mo', status: 'Review' },
                { name: 'Auto-renewal Risk', cost: '$199/mo', status: 'Alert' },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
                >
                  <span className="text-sm text-[#F5F7FF]">{item.name}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-[#A7B0C8]">{item.cost}</span>
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        item.status === 'Cancel'
                          ? 'bg-red-500/20 text-red-400'
                          : item.status === 'Review'
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : 'bg-mint/20 text-mint'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
