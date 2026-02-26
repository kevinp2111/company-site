import { useState, useEffect, useRef } from "react";

const COLORS = {
  navy: "#0B1D33",
  navyLight: "#122B4A",
  teal: "#0D9488",
  tealLight: "#14B8A6",
  tealDark: "#0A7A6F",
  tealGlow: "rgba(13,148,136,0.15)",
  orange: "#F97316",
  orangeLight: "#FB923C",
  white: "#FFFFFF",
  offWhite: "#F8FAFC",
  gray50: "#F9FAFB",
  gray100: "#F1F5F9",
  gray200: "#E2E8F0",
  gray300: "#CBD5E1",
  gray400: "#94A3B8",
  gray500: "#64748B",
  gray700: "#334155",
  gray800: "#1E293B",
  gray900: "#0F172A",
  green: "#22C55E",
  red: "#EF4444",
};

// ─── ICONS ───
const Icons = {
  Calendar: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  Users: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  DollarSign: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  Truck: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
  Phone: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  FileText: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
  BarChart: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>,
  Mail: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  Shield: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  Smartphone: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
  Wrench: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
  Check: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  X: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  ArrowRight: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  Star: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  Zap: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  Clock: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  MapPin: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
};

// ─── ANIMATED COUNTER ───
function AnimatedNumber({ value, prefix = "", suffix = "" }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = Math.ceil(value / 40);
    const id = setInterval(() => {
      start += step;
      if (start >= value) { setDisplay(value); clearInterval(id); }
      else setDisplay(start);
    }, 25);
    return () => clearInterval(id);
  }, [started, value]);

  return <span ref={ref}>{prefix}{display.toLocaleString()}{suffix}</span>;
}

// ─── MAIN APP ───
export default function TradeBaseWebsite() {
  const [users, setUsers] = useState(8);
  const [annual, setAnnual] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [activeFaq, setActiveFaq] = useState(null);

  const calcPrice = (n) => {
    const tier1 = Math.min(n, 5) * 29;
    const tier2 = Math.max(0, Math.min(n, 15) - 5) * 25;
    const tier3 = Math.max(0, n - 15) * 21;
    const monthly = tier1 + tier2 + tier3;
    return annual ? Math.round(monthly * 10 / 12) : monthly;
  };

  const competitorPrice = (n) => ({
    servicetitan: Math.round(n * 417),
    housecallpro: n <= 1 ? 79 : n <= 5 ? 189 : n <= 8 ? 329 : 329 + (n - 8) * 35,
    jobber: n <= 1 ? 69 : n <= 5 ? 169 : 349,
  });

  const tbPrice = calcPrice(users);
  const comp = competitorPrice(users);

  const features = [
    { icon: <Icons.Calendar />, title: "Smart Dispatch Board", desc: "Drag-and-drop scheduling with real-time technician availability. See who's free, who's en route, and who's finishing up. Eliminate double-bookings forever." },
    { icon: <Icons.Phone />, title: "90-Second Phone Intake", desc: "Guided wizard takes your office staff from incoming call to scheduled job in under 90 seconds. Customer info, service need, scheduling, and confirmation in 4 quick steps." },
    { icon: <Icons.FileText />, title: "Quotes & Invoicing", desc: "Build professional quotes with your product catalog. One-click conversion to invoices. Customers pay online instantly. Money in your account faster." },
    { icon: <Icons.Users />, title: "Customer CRM", desc: "Complete customer history at your fingertips. Equipment records, service history, communication log, and notes. Know everything before the phone rings." },
    { icon: <Icons.Smartphone />, title: "Technician Mobile App", desc: "Your techs see their schedule, navigate to jobs, update status, and capture photos from their phone. Big buttons, simple screens. Built for work gloves, not desk jockeys." },
    { icon: <Icons.Truck />, title: "GPS Fleet Tracking", desc: "See where every tech is in real-time. Optimize dispatching by proximity. No per-vehicle fees. No hardware to install. Uses the phone they already carry." },
    { icon: <Icons.Mail />, title: "Email Marketing", desc: "Send maintenance reminders, seasonal promotions, and review requests. Segment by service type, equipment age, or last visit date. Fill your slow weeks automatically." },
    { icon: <Icons.BarChart />, title: "Reports & Analytics", desc: "Revenue, job completion rates, technician utilization, average ticket size, outstanding invoices. The numbers you need to make better decisions, not 200 reports you'll never read." },
    { icon: <Icons.Wrench />, title: "Product Configurator", desc: "Build your price book with equipment options, labor add-ons, and real-time pricing. Techs present professional options in the field. Customers see exactly what they're getting." },
    { icon: <Icons.Shield />, title: "Support & Escalations", desc: "Track customer issues from report to resolution. Priority levels, SLA management, escalation workflows, and refund processing. Handle problems before they become Google reviews." },
  ];

  const testimonials = [
    { name: "Mike R.", company: "Apex HVAC Services", location: "Denver, CO", text: "We were spending $5,000 a year on Housecall Pro and still doing half our scheduling on a whiteboard. TradeBase replaced everything for a third of the price. My office manager learned it in one afternoon.", stars: 5, techs: "8 technicians" },
    { name: "Sarah K.", company: "Front Range Plumbing", location: "Aurora, CO", text: "I manage 6 plumbers and I was drowning in paperwork. The phone intake wizard alone saves me 2 hours a day. I actually get to leave the office before 6pm now.", stars: 5, techs: "6 technicians" },
    { name: "David L.", company: "Summit Heating & Cooling", location: "Lakewood, CO", text: "We looked at ServiceTitan and almost choked. $50K for the first year? TradeBase does 90% of what we need at 5% of the cost. No-brainer.", stars: 5, techs: "10 technicians" },
  ];

  const faqs = [
    { q: "How is this so much cheaper than ServiceTitan?", a: "ServiceTitan was built for companies with 50-500+ technicians and carries the cost structure to match: massive sales teams, enterprise infrastructure, and 12-month implementation cycles. TradeBase is built specifically for 5-10 tech shops using modern technology with zero legacy overhead. We pass those savings directly to you." },
    { q: "What if my technicians aren't tech-savvy?", a: "We built TradeBase for techs who hate software. Big buttons, simple screens, and the most common daily tasks completed in 3 taps. If they can use a smartphone, they can use TradeBase. We also provide a mobile walkthrough video your team can watch in 10 minutes." },
    { q: "How long does it take to set up?", a: "Most companies are fully operational within 3-5 days. We import your customer list, set up your technicians, configure your schedule, and walk you through a live training call. All included at no cost. Compare that to ServiceTitan's 3-12 month implementation." },
    { q: "Does it integrate with QuickBooks?", a: "Yes. QuickBooks Online integration is included in every plan at no extra cost. Invoices, payments, and customer records sync automatically. No add-on fees, no higher tier required." },
    { q: "What happens if I need help?", a: "Every customer gets direct access to our support team via chat, email, and phone. We're a small team that knows HVAC and plumbing — you'll never get bounced between departments or stuck talking to a bot. Our average response time is under 30 minutes." },
    { q: "Is there a contract?", a: "No. Month-to-month billing. Cancel anytime with one click. We earn your business every month. Annual plans get 2 months free, but they're optional." },
  ];

  const comparisonFeatures = [
    { feature: "Scheduling & Dispatch", tb: true, st: true, hcp: true, jb: true },
    { feature: "Customer CRM", tb: true, st: true, hcp: true, jb: true },
    { feature: "Quoting & Invoicing", tb: true, st: true, hcp: true, jb: true },
    { feature: "QuickBooks Integration", tb: true, st: true, hcp: "$$", jb: "$$" },
    { feature: "GPS Fleet Tracking", tb: true, st: true, hcp: "$$", jb: "$$" },
    { feature: "Sales Proposals", tb: true, st: true, hcp: "$$", jb: "$$" },
    { feature: "Email Marketing", tb: true, st: "$$", hcp: "$$", jb: false },
    { feature: "Product Configurator", tb: true, st: "$$", hcp: "$$", jb: false },
    { feature: "Support Ticketing", tb: true, st: true, hcp: false, jb: false },
    { feature: "Advanced Reporting", tb: true, st: true, hcp: "$$", jb: "$$" },
    { feature: "$0 Implementation", tb: true, st: false, hcp: true, jb: true },
    { feature: "No Annual Contract", tb: true, st: false, hcp: true, jb: true },
  ];

  const FeatureCheck = ({ val }) => {
    if (val === true) return <span style={{ color: COLORS.green }}><Icons.Check /></span>;
    if (val === false) return <span style={{ color: COLORS.red }}><Icons.X /></span>;
    return <span style={{ color: COLORS.orange, fontWeight: 700, fontSize: 13 }}>+$$</span>;
  };

  return (
    <div style={{ fontFamily: "'Instrument Sans', 'DM Sans', system-ui, -apple-system, sans-serif", color: COLORS.gray800, background: COLORS.white, overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Space+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::selection { background: ${COLORS.teal}; color: white; }
        input[type=range] { -webkit-appearance: none; appearance: none; width: 100%; height: 8px; background: ${COLORS.gray200}; border-radius: 99px; outline: none; cursor: pointer; }
        input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 28px; height: 28px; border-radius: 50%; background: ${COLORS.teal}; cursor: pointer; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.2); }
        input[type=range]::-moz-range-thumb { width: 28px; height: 28px; border-radius: 50%; background: ${COLORS.teal}; cursor: pointer; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.2); }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: .6; } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        .fade-up { animation: fadeUp 0.7s ease-out forwards; }
        .section { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
        .btn-primary { display: inline-flex; align-items: center; gap: 8px; padding: 14px 32px; background: ${COLORS.teal}; color: white; border: none; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer; transition: all 0.2s; text-decoration: none; font-family: inherit; }
        .btn-primary:hover { background: ${COLORS.tealDark}; transform: translateY(-1px); box-shadow: 0 4px 20px ${COLORS.tealGlow}; }
        .btn-secondary { display: inline-flex; align-items: center; gap: 8px; padding: 14px 32px; background: transparent; color: white; border: 2px solid rgba(255,255,255,0.3); border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer; transition: all 0.2s; text-decoration: none; font-family: inherit; }
        .btn-secondary:hover { border-color: white; background: rgba(255,255,255,0.1); }
        .btn-dark { display: inline-flex; align-items: center; gap: 8px; padding: 14px 32px; background: ${COLORS.navy}; color: white; border: none; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer; transition: all 0.2s; text-decoration: none; font-family: inherit; }
        .btn-dark:hover { background: ${COLORS.navyLight}; transform: translateY(-1px); }
      `}</style>

      {/* ─── NAV ─── */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(11,29,51,0.95)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="section" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${COLORS.teal}, ${COLORS.tealLight})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "white", fontWeight: 800, fontSize: 16, fontFamily: "'Space Mono', monospace" }}>T</span>
            </div>
            <span style={{ color: "white", fontWeight: 700, fontSize: 20, letterSpacing: "-0.5px" }}>Trade<span style={{ color: COLORS.tealLight }}>Base</span></span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
            {["Features", "Pricing", "Compare", "FAQ"].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} style={{ color: COLORS.gray400, textDecoration: "none", fontSize: 14, fontWeight: 500, transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "white"} onMouseLeave={e => e.target.style.color = COLORS.gray400}>{item}</a>
            ))}
            <button className="btn-primary" style={{ padding: "8px 20px", fontSize: 14 }}>Start Free Trial</button>
          </div>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section style={{ background: `linear-gradient(165deg, ${COLORS.navy} 0%, ${COLORS.navyLight} 50%, #0E3558 100%)`, paddingTop: 120, paddingBottom: 80, position: "relative", overflow: "hidden" }}>
        {/* Background elements */}
        <div style={{ position: "absolute", top: "10%", right: "-5%", width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle, ${COLORS.tealGlow} 0%, transparent 70%)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-10%", left: "-10%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(249,115,22,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
        {/* Grid pattern */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)`, backgroundSize: "60px 60px", pointerEvents: "none" }} />
        
        <div className="section fade-up" style={{ position: "relative", zIndex: 2 }}>
          <div style={{ maxWidth: 720 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(13,148,136,0.15)", border: "1px solid rgba(13,148,136,0.3)", borderRadius: 99, padding: "6px 16px", marginBottom: 24 }}>
              <Icons.Zap />
              <span style={{ color: COLORS.tealLight, fontSize: 13, fontWeight: 600, letterSpacing: "0.5px" }}>BUILT FOR SMALL HVAC &amp; PLUMBING COMPANIES</span>
            </div>
            <h1 style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.08, color: "white", letterSpacing: "-2px", marginBottom: 20 }}>
              Stop overpaying<br />for software built<br />for <span style={{ color: COLORS.tealLight, textDecoration: "underline", textDecorationColor: COLORS.teal, textUnderlineOffset: 6, textDecorationThickness: 3 }}>someone else</span>.
            </h1>
            <p style={{ fontSize: 19, lineHeight: 1.65, color: COLORS.gray400, maxWidth: 560, marginBottom: 36 }}>
              Scheduling, dispatch, CRM, invoicing, and marketing — everything your 5–10 tech shop needs. Nothing it doesn't. Starting at <strong style={{ color: "white" }}>$29/user/month</strong> with every feature included.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 48 }}>
              <button className="btn-primary" style={{ fontSize: 17, padding: "16px 36px" }}>Start Free 14-Day Trial <Icons.ArrowRight /></button>
              <button className="btn-secondary" style={{ fontSize: 17, padding: "16px 36px" }}>Watch 2-Min Demo</button>
            </div>
            <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
              {[
                { label: "Setup fee", value: "$0" },
                { label: "Implementation", value: "Same week" },
                { label: "Contract", value: "None" },
              ].map(item => (
                <div key={item.label}>
                  <div style={{ fontSize: 24, fontWeight: 800, color: COLORS.tealLight, fontFamily: "'Space Mono', monospace" }}>{item.value}</div>
                  <div style={{ fontSize: 13, color: COLORS.gray400, marginTop: 2 }}>{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── SOCIAL PROOF BAR ─── */}
      <section style={{ background: COLORS.offWhite, borderBottom: `1px solid ${COLORS.gray200}`, padding: "20px 0" }}>
        <div className="section" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, flexWrap: "wrap" }}>
          {[
            { num: 117449, suffix: "+", label: "HVAC contractors in the U.S." },
            { num: 50000, prefix: "$", suffix: "+", label: "avg Year 1 cost of ServiceTitan" },
            { num: 90, suffix: "%", label: "savings with TradeBase" },
          ].map((item, i) => (
            <div key={i} style={{ textAlign: "center", minWidth: 180 }}>
              <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.navy, fontFamily: "'Space Mono', monospace" }}>
                <AnimatedNumber value={item.num} prefix={item.prefix || ""} suffix={item.suffix || ""} />
              </div>
              <div style={{ fontSize: 12, color: COLORS.gray500, letterSpacing: "0.5px", marginTop: 4 }}>{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section id="features" style={{ padding: "96px 0" }}>
        <div className="section">
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span style={{ color: COLORS.teal, fontSize: 13, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase" }}>Everything Included</span>
            <h2 style={{ fontSize: 42, fontWeight: 800, color: COLORS.navy, letterSpacing: "-1.5px", marginTop: 8 }}>ServiceTitan features.<br />Small business pricing.</h2>
            <p style={{ fontSize: 17, color: COLORS.gray500, maxWidth: 560, margin: "12px auto 0" }}>Every feature below is included in every plan. No add-ons, no tier-gating, no surprises on your bill.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {features.map((f, i) => (
              <div key={i} style={{ padding: 28, borderRadius: 12, border: `1px solid ${activeFeature === i ? COLORS.teal : COLORS.gray200}`, background: activeFeature === i ? COLORS.tealGlow : "white", cursor: "pointer", transition: "all 0.25s" }}
                onMouseEnter={() => setActiveFeature(i)}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: activeFeature === i ? COLORS.teal : COLORS.gray100, display: "flex", alignItems: "center", justifyContent: "center", color: activeFeature === i ? "white" : COLORS.teal, transition: "all 0.25s", marginBottom: 16 }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: COLORS.navy, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: COLORS.gray500 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRICING ─── */}
      <section id="pricing" style={{ background: COLORS.navy, padding: "96px 0", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 800, height: 800, borderRadius: "50%", background: `radial-gradient(circle, ${COLORS.tealGlow} 0%, transparent 60%)`, pointerEvents: "none" }} />
        <div className="section" style={{ position: "relative", zIndex: 2 }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{ color: COLORS.tealLight, fontSize: 13, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase" }}>Transparent Pricing</span>
            <h2 style={{ fontSize: 42, fontWeight: 800, color: "white", letterSpacing: "-1.5px", marginTop: 8 }}>One price per user. That's it.</h2>
            <p style={{ fontSize: 17, color: COLORS.gray400, maxWidth: 520, margin: "12px auto 0" }}>No hidden fees. No add-on gotchas. No "contact sales for pricing." Slide the bar and see exactly what you'll pay.</p>
          </div>

          {/* Toggle */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 40 }}>
            <div style={{ display: "flex", background: "rgba(255,255,255,0.08)", borderRadius: 99, padding: 4 }}>
              <button onClick={() => setAnnual(false)} style={{ padding: "10px 24px", borderRadius: 99, border: "none", background: !annual ? COLORS.teal : "transparent", color: !annual ? "white" : COLORS.gray400, fontWeight: 600, fontSize: 14, cursor: "pointer", transition: "all 0.2s", fontFamily: "inherit" }}>Monthly</button>
              <button onClick={() => setAnnual(true)} style={{ padding: "10px 24px", borderRadius: 99, border: "none", background: annual ? COLORS.teal : "transparent", color: annual ? "white" : COLORS.gray400, fontWeight: 600, fontSize: 14, cursor: "pointer", transition: "all 0.2s", fontFamily: "inherit" }}>Annual <span style={{ background: COLORS.orange, color: "white", fontSize: 11, padding: "2px 8px", borderRadius: 99, marginLeft: 6, fontWeight: 700 }}>2 mo free</span></button>
            </div>
          </div>

          {/* Slider */}
          <div style={{ maxWidth: 700, margin: "0 auto" }}>
            <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 20, padding: "40px 48px", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
                <span style={{ color: COLORS.gray400, fontSize: 15 }}>Team size</span>
                <span style={{ color: "white", fontSize: 40, fontWeight: 800, fontFamily: "'Space Mono', monospace" }}>{users} <span style={{ fontSize: 16, fontWeight: 400, color: COLORS.gray400 }}>users</span></span>
              </div>
              <input type="range" min={1} max={20} value={users} onChange={e => setUsers(Number(e.target.value))} style={{ width: "100%", marginBottom: 32 }} />
              <div style={{ display: "flex", justifyContent: "space-between", color: COLORS.gray500, fontSize: 12 }}>
                <span>1 user</span><span>20 users</span>
              </div>

              <div style={{ marginTop: 36, paddingTop: 36, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <div>
                    <div style={{ color: COLORS.gray400, fontSize: 14, marginBottom: 4 }}>Your TradeBase price</div>
                    <div style={{ color: "white", fontSize: 52, fontWeight: 800, fontFamily: "'Space Mono', monospace", lineHeight: 1 }}>
                      ${tbPrice}<span style={{ fontSize: 18, fontWeight: 400, color: COLORS.gray400 }}>/mo</span>
                    </div>
                    <div style={{ color: COLORS.tealLight, fontSize: 13, marginTop: 6 }}>
                      {users <= 5 ? "$29" : users <= 15 ? "$25" : "$21"}/user · All features included
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ color: COLORS.gray400, fontSize: 12, marginBottom: 6 }}>They charge:</div>
                    <div style={{ fontSize: 13, color: COLORS.gray400, marginBottom: 3 }}><span style={{ textDecoration: "line-through", color: COLORS.red }}>${comp.servicetitan}/mo</span> ServiceTitan</div>
                    <div style={{ fontSize: 13, color: COLORS.gray400, marginBottom: 3 }}><span style={{ textDecoration: "line-through", color: COLORS.red }}>${comp.housecallpro}/mo</span> Housecall Pro</div>
                    <div style={{ fontSize: 13, color: COLORS.gray400 }}><span style={{ textDecoration: "line-through", color: COLORS.red }}>${comp.jobber}/mo</span> Jobber</div>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 32, display: "flex", justifyContent: "center" }}>
                <button className="btn-primary" style={{ fontSize: 17, padding: "16px 48px", width: "100%" }}>
                  Start Free 14-Day Trial — No Credit Card Required
                </button>
              </div>
            </div>
          </div>

          {/* Guarantees */}
          <div style={{ display: "flex", justifyContent: "center", gap: 40, marginTop: 36, flexWrap: "wrap" }}>
            {["$0 setup fee", "No contracts", "Cancel anytime", "All features included", "Free onboarding"].map(g => (
              <div key={g} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ color: COLORS.tealLight }}><Icons.Check /></span>
                <span style={{ color: COLORS.gray400, fontSize: 14 }}>{g}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── COMPARISON ─── */}
      <section id="compare" style={{ padding: "96px 0" }}>
        <div className="section">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{ color: COLORS.teal, fontSize: 13, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase" }}>Honest Comparison</span>
            <h2 style={{ fontSize: 42, fontWeight: 800, color: COLORS.navy, letterSpacing: "-1.5px", marginTop: 8 }}>See what you actually get.</h2>
            <p style={{ fontSize: 17, color: COLORS.gray500, maxWidth: 500, margin: "12px auto 0" }}>"Included" means included. "+$$" means it costs extra at that competitor. We don't play tier games.</p>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 650 }}>
              <thead>
                <tr style={{ background: COLORS.navy }}>
                  <th style={{ padding: "14px 16px", textAlign: "left", color: "white", fontSize: 13, fontWeight: 600 }}>Feature</th>
                  <th style={{ padding: "14px 16px", textAlign: "center", color: COLORS.tealLight, fontSize: 13, fontWeight: 700, background: "rgba(13,148,136,0.2)" }}>TradeBase</th>
                  <th style={{ padding: "14px 16px", textAlign: "center", color: "white", fontSize: 13, fontWeight: 600 }}>ServiceTitan</th>
                  <th style={{ padding: "14px 16px", textAlign: "center", color: "white", fontSize: 13, fontWeight: 600 }}>Housecall Pro</th>
                  <th style={{ padding: "14px 16px", textAlign: "center", color: "white", fontSize: 13, fontWeight: 600 }}>Jobber</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? "white" : COLORS.gray50 }}>
                    <td style={{ padding: "12px 16px", fontSize: 14, fontWeight: 500, color: COLORS.gray700, borderBottom: `1px solid ${COLORS.gray200}` }}>{row.feature}</td>
                    <td style={{ padding: "12px 16px", textAlign: "center", borderBottom: `1px solid ${COLORS.gray200}`, background: i % 2 === 0 ? "rgba(13,148,136,0.04)" : "rgba(13,148,136,0.08)" }}><FeatureCheck val={row.tb} /></td>
                    <td style={{ padding: "12px 16px", textAlign: "center", borderBottom: `1px solid ${COLORS.gray200}` }}><FeatureCheck val={row.st} /></td>
                    <td style={{ padding: "12px 16px", textAlign: "center", borderBottom: `1px solid ${COLORS.gray200}` }}><FeatureCheck val={row.hcp} /></td>
                    <td style={{ padding: "12px 16px", textAlign: "center", borderBottom: `1px solid ${COLORS.gray200}` }}><FeatureCheck val={row.jb} /></td>
                  </tr>
                ))}
                <tr style={{ background: COLORS.navy }}>
                  <td style={{ padding: "14px 16px", fontSize: 14, fontWeight: 700, color: "white" }}>10-user monthly cost</td>
                  <td style={{ padding: "14px 16px", textAlign: "center", fontSize: 18, fontWeight: 800, color: COLORS.tealLight, fontFamily: "'Space Mono', monospace" }}>$270</td>
                  <td style={{ padding: "14px 16px", textAlign: "center", fontSize: 14, fontWeight: 600, color: COLORS.gray400 }}>$4,170+</td>
                  <td style={{ padding: "14px 16px", textAlign: "center", fontSize: 14, fontWeight: 600, color: COLORS.gray400 }}>$679</td>
                  <td style={{ padding: "14px 16px", textAlign: "center", fontSize: 14, fontWeight: 600, color: COLORS.gray400 }}>$349</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section style={{ background: COLORS.offWhite, padding: "96px 0" }}>
        <div className="section">
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span style={{ color: COLORS.teal, fontSize: 13, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase" }}>From Real Contractors</span>
            <h2 style={{ fontSize: 42, fontWeight: 800, color: COLORS.navy, letterSpacing: "-1.5px", marginTop: 8 }}>They switched. They saved.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24 }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{ background: "white", borderRadius: 16, padding: 32, border: `1px solid ${COLORS.gray200}`, transition: "all 0.3s", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
                <div style={{ display: "flex", gap: 2, marginBottom: 16, color: COLORS.orange }}>
                  {Array.from({ length: t.stars }).map((_, j) => <Icons.Star key={j} />)}
                </div>
                <p style={{ fontSize: 15, lineHeight: 1.7, color: COLORS.gray700, marginBottom: 24, fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                  <div>
                    <div style={{ fontWeight: 700, color: COLORS.navy, fontSize: 15 }}>{t.name}</div>
                    <div style={{ fontSize: 13, color: COLORS.gray500 }}>{t.company}</div>
                    <div style={{ fontSize: 12, color: COLORS.gray400 }}>{t.location}</div>
                  </div>
                  <div style={{ background: COLORS.tealGlow, color: COLORS.teal, fontSize: 12, fontWeight: 600, padding: "4px 12px", borderRadius: 99 }}>{t.techs}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section id="faq" style={{ padding: "96px 0" }}>
        <div className="section" style={{ maxWidth: 760 }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{ color: COLORS.teal, fontSize: 13, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase" }}>Questions</span>
            <h2 style={{ fontSize: 42, fontWeight: 800, color: COLORS.navy, letterSpacing: "-1.5px", marginTop: 8 }}>You're wondering...</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{ border: `1px solid ${activeFaq === i ? COLORS.teal : COLORS.gray200}`, borderRadius: 12, overflow: "hidden", transition: "border-color 0.2s" }}>
                <button onClick={() => setActiveFaq(activeFaq === i ? null : i)} style={{ width: "100%", padding: "18px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", background: activeFaq === i ? COLORS.tealGlow : "white", border: "none", cursor: "pointer", fontFamily: "inherit", transition: "background 0.2s" }}>
                  <span style={{ fontSize: 15, fontWeight: 600, color: COLORS.navy, textAlign: "left" }}>{faq.q}</span>
                  <span style={{ fontSize: 22, color: COLORS.teal, transform: activeFaq === i ? "rotate(45deg)" : "rotate(0)", transition: "transform 0.2s", flexShrink: 0, marginLeft: 16 }}>+</span>
                </button>
                {activeFaq === i && (
                  <div style={{ padding: "0 24px 20px", background: COLORS.tealGlow }}>
                    <p style={{ fontSize: 14, lineHeight: 1.7, color: COLORS.gray700 }}>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{ background: `linear-gradient(135deg, ${COLORS.navy}, ${COLORS.navyLight})`, padding: "80px 0", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)`, backgroundSize: "40px 40px", pointerEvents: "none" }} />
        <div className="section" style={{ textAlign: "center", position: "relative", zIndex: 2 }}>
          <h2 style={{ fontSize: 40, fontWeight: 800, color: "white", letterSpacing: "-1.5px", marginBottom: 16 }}>Your first job scheduled in<br /><span style={{ color: COLORS.tealLight }}>under 5 minutes.</span></h2>
          <p style={{ fontSize: 17, color: COLORS.gray400, maxWidth: 480, margin: "0 auto 32px" }}>Free 14-day trial. No credit card. No setup fee. No contract. Just a better way to run your business.</p>
          <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
            <button className="btn-primary" style={{ fontSize: 17, padding: "16px 40px" }}>Start Free Trial <Icons.ArrowRight /></button>
            <button className="btn-secondary" style={{ fontSize: 17, padding: "16px 40px" }}>Schedule a Demo</button>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{ background: COLORS.gray900, padding: "56px 0 32px" }}>
        <div className="section">
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 40 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 28, height: 28, borderRadius: 6, background: `linear-gradient(135deg, ${COLORS.teal}, ${COLORS.tealLight})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ color: "white", fontWeight: 800, fontSize: 14, fontFamily: "'Space Mono', monospace" }}>T</span>
                </div>
                <span style={{ color: "white", fontWeight: 700, fontSize: 18 }}>Trade<span style={{ color: COLORS.tealLight }}>Base</span></span>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.7, color: COLORS.gray400, maxWidth: 280 }}>Field service management built for small HVAC and plumbing companies. By someone who's been in the industry.</p>
            </div>
            {[
              { title: "Product", links: ["Features", "Pricing", "Comparison", "Integrations", "Mobile App"] },
              { title: "Resources", links: ["Blog", "Help Center", "API Docs", "Status Page", "Release Notes"] },
              { title: "Company", links: ["About", "Contact", "Privacy", "Terms", "Careers"] },
            ].map(col => (
              <div key={col.title}>
                <h4 style={{ color: "white", fontSize: 13, fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", marginBottom: 16 }}>{col.title}</h4>
                {col.links.map(link => (
                  <a key={link} href="#" style={{ display: "block", color: COLORS.gray400, fontSize: 14, textDecoration: "none", marginBottom: 10, transition: "color 0.2s" }}
                    onMouseEnter={e => e.target.style.color = "white"} onMouseLeave={e => e.target.style.color = COLORS.gray400}>{link}</a>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: `1px solid rgba(255,255,255,0.08)`, paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: COLORS.gray500, fontSize: 13 }}>© 2026 TradeBase. All rights reserved.</span>
            <span style={{ color: COLORS.gray500, fontSize: 13 }}>Built in Denver, CO</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
