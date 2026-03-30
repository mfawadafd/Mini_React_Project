import { useEffect, useRef, useState } from "react";

/* ── Animated counter (reused from Companies) ─────────────────────── */
function AnimatedCounter({ target, suffix = "", duration = 2000 }) {
  const [value, setValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();
  const frameId = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) { setIsVisible(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const to = Number(target) || 0;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setValue(Math.round(to * ease));
      if (progress < 1) frameId.current = requestAnimationFrame(tick);
    };
    frameId.current = requestAnimationFrame(tick);
    return () => { if (frameId.current) cancelAnimationFrame(frameId.current); };
  }, [target, duration, isVisible]);

  return (
    <span ref={domRef} className="relative inline-block">
      {value}
      <span className="text-white text-2xl font-bold absolute -top-1 -right-4">{suffix}</span>
    </span>
  );
}

/* ── Value card ────────────────────────────────────────────────────── */
function ValueCard({ icon, title, desc }) {
  return (
    <div className="group relative bg-white border border-gray-100 rounded-3xl p-7 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-400 overflow-hidden cursor-default">
      <div className="absolute inset-0 bg-gradient-to-br from-[#4d2442]/5 to-green-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-3xl" />
      <div className="relative z-10">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#4d2442] to-[#812d6b] flex items-center justify-center text-2xl mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-[#4d2442] mb-2">{title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

/* ── Main Component ────────────────────────────────────────────────── */
export default function About() {
  const stats = [
    { number: 10,  suffix: "+", label: "Years Experience" },
    { number: 110, suffix: "+", label: "Satisfied Students" },
    { number: 160, suffix: "+", label: "Projects Completed" },
    { number: 99,  suffix: "%", label: "Client Satisfaction" },
  ];

  const values = [
    { icon: "🎯", title: "Mission-Driven",   desc: "We exist to democratize tech education and make world-class learning accessible to everyone, everywhere." },
    { icon: "🚀", title: "Innovation First", desc: "From AI-powered tools to cutting-edge curriculum, we stay ahead so our students always have the edge." },
    { icon: "🤝", title: "Mentorship",        desc: "Every student gets personal guidance from industry practitioners — not just videos and slides." },
    { icon: "🌍", title: "Global Community",  desc: "Join a thriving network of learners, alumni, and professionals across the globe." },
    { icon: "📜", title: "Certification",     desc: "Earn industry-recognized certificates that employers trust and respect worldwide." },
    { icon: "⚡", title: "Fast-Track Growth", desc: "Our proven framework takes you from zero to job-ready in the shortest time possible." },
  ];

  return (
    <div className="w-full bg-white overflow-x-hidden">

      {/* ── Keyframes ─────────────────────────────────────────────── */}
      <style>{`
        @keyframes marqueeLeft {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track { animation: marqueeLeft 22s linear infinite; }
        .marquee-track:hover { animation-play-state: paused; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.7s ease both; }
        .fade-up-d1 { animation-delay: 0.1s; }
        .fade-up-d2 { animation-delay: 0.25s; }
        .fade-up-d3 { animation-delay: 0.4s; }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-14px); }
        }
        .float { animation: float 5s ease-in-out infinite; }
      `}</style>

      {/* ══ 1. HERO MARQUEE BANNER ════════════════════════════════════ */}
      <div className="w-full pt-20 bg-white border-b border-gray-100">
        <div
          className="w-full overflow-hidden py-4 bg-[#4d2442]"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          }}
        >
          <div className="flex w-max marquee-track items-center gap-16 px-8">
            {Array(8).fill("✦ ABOUT FUTURE SKILLS HUB").map((t, i) => (
              <span key={i} className="text-white/80 text-sm font-bold tracking-widest uppercase whitespace-nowrap">{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ══ 2. HERO — WHO WE ARE ══════════════════════════════════════ */}
      <section className="relative w-full py-20 lg:py-28 overflow-hidden">
        {/* Background blob */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#4d2442]/6 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-green-400/8 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left — Text */}
            <div className="order-1 fade-up">
              <span className="inline-block py-1 px-4 rounded-full bg-[#4d2442]/10 text-[#4d2442] text-xs font-bold tracking-widest uppercase mb-6">
                Who We Are
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
                <span className="text-[#4d2442]">We Are</span><br />
                <span className="text-green-500">Future Skills</span><br />
                <span className="text-gray-800">Hub</span>
              </h1>
              <p className="text-lg text-gray-500 leading-relaxed mb-5 fade-up fade-up-d1">
                A premium tech education platform transforming beginners into
                industry-ready professionals through hands-on <strong className="text-[#4d2442]">AI & Coding</strong> courses.
              </p>
              <p className="text-lg text-gray-500 leading-relaxed mb-8 fade-up fade-up-d2">
                We provide world-class tools, real mentorship, and a thriving
                community — everything you need to launch your tech career
                with <strong className="text-green-600">confidence</strong>.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 fade-up fade-up-d3">
                <button className="px-8 py-4 bg-[#4d2442] text-white font-semibold rounded-full shadow-lg hover:scale-105 hover:bg-[#612D53] transition-all duration-200 cursor-pointer">
                  View Our Courses →
                </button>
                <a
                  href="https://wa.me/923169753567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-8 py-4 bg-green-500 text-white font-semibold rounded-full shadow-lg hover:scale-105 hover:bg-green-600 transition-all duration-200 cursor-pointer"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.52 3.48A11.91 11.91 0 0012.06 0C5.48 0 .16 5.32.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.32-1.65a11.9 11.9 0 005.74 1.46h.01c6.58 0 11.9-5.32 11.9-11.9 0-3.18-1.24-6.17-3.45-8.43zM12.07 21.3a9.4 9.4 0 01-4.8-1.31l-.34-.2-3.75.98 1-3.66-.22-.37a9.36 9.36 0 01-1.43-5.03c0-5.18 4.22-9.4 9.41-9.4 2.51 0 4.87.98 6.64 2.76a9.33 9.33 0 012.76 6.63c0 5.19-4.22 9.4-9.4 9.4zm5.16-7.04c-.28-.14-1.65-.82-1.9-.91-.25-.09-.43-.14-.61.14-.18.28-.7.91-.86 1.1-.16.19-.32.21-.6.07-.28-.14-1.17-.43-2.23-1.38-.83-.74-1.38-1.65-1.54-1.93-.16-.28-.02-.43.12-.57.12-.12.28-.32.42-.48.14-.16.19-.28.28-.46.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.02-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.28-.96.94-.96 2.29 0 1.35.99 2.65 1.13 2.83.14.18 1.95 2.97 4.73 4.16.66.28 1.18.45 1.58.58.66.21 1.26.18 1.74.11.53-.08 1.65-.67 1.88-1.31.23-.64.23-1.19.16-1.31-.07-.12-.25-.19-.53-.33z" />
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Right — Floating image card */}
            <div className="order-2 relative flex justify-center">
              <div className="absolute -inset-6 bg-gradient-to-br from-[#4d2442]/20 to-green-400/20 rounded-[2rem] blur-3xl opacity-60" />
              <div className="relative bg-white rounded-3xl shadow-2xl p-4 border border-gray-100 float">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                  alt="Future Skills Hub Team"
                  className="w-full h-[320px] lg:h-[420px] object-cover rounded-2xl"
                />
                {/* Floating badge */}
                <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl px-5 py-3 flex items-center gap-3 border border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-lg">✓</div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium">Students Enrolled</p>
                    <p className="text-lg font-extrabold text-[#4d2442]">110+ Happy Learners</p>
                  </div>
                </div>
                <div className="absolute -top-5 -right-5 bg-[#4d2442] rounded-2xl shadow-xl px-5 py-3">
                  <p className="text-white text-xs font-semibold">Since 2015</p>
                  <p className="text-green-400 text-lg font-extrabold">10+ Years</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══ 3. STATS BAND ═════════════════════════════════════════════ */}
      <div className="w-full bg-[#4d2442] py-14">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <div key={i} className="group">
              <div className="text-4xl lg:text-6xl font-extrabold text-green-400 mb-1">
                <AnimatedCounter target={s.number} suffix={s.suffix} />
              </div>
              <p className="text-blue-100 text-sm font-medium mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ══ 4. MISSION / VISION ═══════════════════════════════════════ */}
      <section className="w-full py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block py-1 px-4 rounded-full bg-[#4d2442]/10 text-[#4d2442] text-xs font-bold tracking-widest uppercase mb-4">
              Our Purpose
            </span>
            <h2 className="text-3xl lg:text-5xl font-extrabold text-gray-900">
              Mission & <span className="text-green-500">Vision</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="relative bg-[#4d2442] rounded-3xl p-10 overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-green-400/10 rounded-full translate-y-1/2 -translate-x-1/2" />
              <div className="relative z-10">
                <div className="w-16 h-16 bg-green-400/20 rounded-2xl flex items-center justify-center text-3xl mb-6">🎯</div>
                <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
                <p className="text-white/70 leading-relaxed text-base">
                  To empower the next generation of tech professionals by delivering
                  affordable, practical, and world-class education in AI, Web Development,
                  and emerging technologies — breaking barriers and building futures.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="relative bg-white border-2 border-[#4d2442]/15 rounded-3xl p-10 overflow-hidden group hover:scale-[1.02] hover:border-[#4d2442]/40 transition-all duration-300">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#4d2442]/4 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="relative z-10">
                <div className="w-16 h-16 bg-[#4d2442]/10 rounded-2xl flex items-center justify-center text-3xl mb-6">🌟</div>
                <h3 className="text-2xl font-bold text-[#4d2442] mb-4">Our Vision</h3>
                <p className="text-gray-500 leading-relaxed text-base">
                  To become the most impactful tech education ecosystem in the region —
                  where every student, regardless of background, can access the skills
                  needed to thrive in a technology-driven world.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 5. CORE VALUES GRID ═══════════════════════════════════════ */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block py-1 px-4 rounded-full bg-green-50 text-green-600 text-xs font-bold tracking-widest uppercase mb-4">
              Core Values
            </span>
            <h2 className="text-3xl lg:text-5xl font-extrabold text-gray-900">
              What Makes Us <span className="text-[#4d2442]">Different</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => <ValueCard key={i} {...v} />)}
          </div>
        </div>
      </section>

      {/* ══ 6. WHY CHOOSE US — HORIZONTAL FEATURE LIST ═══════════════ */}
      <section className="w-full py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            <div>
              <span className="inline-block py-1 px-4 rounded-full bg-[#4d2442]/10 text-[#4d2442] text-xs font-bold tracking-widest uppercase mb-6">
                Why FSH
              </span>
              <h2 className="text-3xl lg:text-5xl font-extrabold text-gray-900 mb-4">
                Why Choose <span className="text-green-500">Future Skills Hub?</span>
              </h2>
              <p className="text-gray-500 text-lg mb-10 leading-relaxed">
                We're not just another online school. We're a complete ecosystem
                designed to transform beginners into career-ready professionals.
              </p>

              <ul className="space-y-5">
                {[
                  { title: "Industry-Expert Instructors",  desc: "Learn from practitioners working at top companies globally." },
                  { title: "Project-Based Learning",       desc: "Build real-world projects you can add directly to your portfolio." },
                  { title: "Lifetime Access",              desc: "Course materials are yours forever — learn at your pace." },
                  { title: "Job Placement Support",        desc: "Dedicated career guidance, CV reviews, and interview prep." },
                  { title: "Community of Learners",        desc: "Join 100+ active students and alumni pushing each other forward." },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-sm mt-0.5">✓</div>
                    <div>
                      <h4 className="font-bold text-gray-900">{item.title}</h4>
                      <p className="text-gray-500 text-sm">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right — Testimonial card stack */}
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-[#4d2442]/10 to-green-400/10 rounded-3xl blur-2xl" />
              <div className="relative space-y-4 w-full max-w-sm mx-auto">
                {[
                  { name: "Ali Hassan",    role: "Full-Stack Developer",  text: "FSH didn't just teach me to code — it gave me a career. I landed my first job within 3 months!", stars: 5 },
                  { name: "Sara Khan",     role: "AI Engineer",           text: "The AI course was next-level. Real projects, great mentors, and a community that pushed me daily.", stars: 5 },
                  { name: "Umar Farooq",  role: "Mobile App Developer",  text: "Worth every rupee. The support system here is better than any bootcamp I've seen.", stars: 5 },
                ].map((t, i) => (
                  <div key={i} className={`bg-white rounded-2xl shadow-lg p-5 border border-gray-100 ${i === 1 ? "ml-6" : ""}`}>
                    <div className="flex gap-0.5 mb-2">
                      {Array(t.stars).fill("⭐").map((s, si) => <span key={si} className="text-sm">{s}</span>)}
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed mb-3">"{t.text}"</p>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#4d2442] to-[#812d6b] flex items-center justify-center text-white font-bold text-sm">
                        {t.name[0]}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                        <p className="text-gray-400 text-xs">{t.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══ 7. CTA BAND ═══════════════════════════════════════════════ */}
      <section className="w-full bg-[#4d2442] py-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-green-400/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block py-1 px-4 rounded-full bg-white/10 text-white text-xs font-bold tracking-widest uppercase mb-6">
            Ready to Begin?
          </span>
          <h2 className="text-3xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
            Shape Your Future with <br />
            <span className="text-green-400">Future Skills Hub</span>
          </h2>
          <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
            Join 110+ students who've already transformed their lives. Your journey to a tech career starts here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-10 py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-full shadow-xl hover:scale-105 transition-all duration-200 cursor-pointer">
              Get Started Free →
            </button>
            <a
              href="https://wa.me/923169753567"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-10 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full border border-white/20 hover:scale-105 transition-all duration-200 cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.52 3.48A11.91 11.91 0 0012.06 0C5.48 0 .16 5.32.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.32-1.65a11.9 11.9 0 005.74 1.46h.01c6.58 0 11.9-5.32 11.9-11.9 0-3.18-1.24-6.17-3.45-8.43zM12.07 21.3a9.4 9.4 0 01-4.8-1.31l-.34-.2-3.75.98 1-3.66-.22-.37a9.36 9.36 0 01-1.43-5.03c0-5.18 4.22-9.4 9.41-9.4 2.51 0 4.87.98 6.64 2.76a9.33 9.33 0 012.76 6.63c0 5.19-4.22 9.4-9.4 9.4zm5.16-7.04c-.28-.14-1.65-.82-1.9-.91-.25-.09-.43-.14-.61.14-.18.28-.7.91-.86 1.1-.16.19-.32.21-.6.07-.28-.14-1.17-.43-2.23-1.38-.83-.74-1.38-1.65-1.54-1.93-.16-.28-.02-.43.12-.57.12-.12.28-.32.42-.48.14-.16.19-.28.28-.46.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.02-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.28-.96.94-.96 2.29 0 1.35.99 2.65 1.13 2.83.14.18 1.95 2.97 4.73 4.16.66.28 1.18.45 1.58.58.66.21 1.26.18 1.74.11.53-.08 1.65-.67 1.88-1.31.23-.64.23-1.19.16-1.31-.07-.12-.25-.19-.53-.33z" />
              </svg>
              Talk to Us on WhatsApp
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
