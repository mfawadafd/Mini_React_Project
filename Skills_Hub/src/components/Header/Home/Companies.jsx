import { useEffect, useRef, useState } from "react";
import {
  FaMicrosoft,
  FaGoogle,
  FaApple,
  FaFacebook,
  FaAmazon,
  FaSpotify,
  FaStripe,
  FaAws,
} from "react-icons/fa";

function AnimatedCounter({ target, suffix = "", duration = 2000 }) {
  const [value, setValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();
  const animationFrameId = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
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
      if (progress < 1)
        animationFrameId.current = requestAnimationFrame(tick);
    };

    animationFrameId.current = requestAnimationFrame(tick);

    return () => {
      if (animationFrameId.current)
        cancelAnimationFrame(animationFrameId.current);
    };
  }, [target, duration, isVisible]);

  return (
    <span ref={domRef} className="relative inline-block">
      {value}
      <span className="text-white text-3xl font-bold absolute -top-2 -right-4">{suffix}</span>
    </span>
  );
}

export default function Companies() {
  const stats = [
    { number: 10, suffix: "+", label: "Experience in IT Field" },
    { number: 110, suffix: "+", label: "Satisfied Customers" },
    { number: 160, suffix: "+", label: "Completed Projects" },
    { number: 99, suffix: "%", label: "Client Satisfaction" },
  ];

  const companies = [
    { name: "Microsoft", logo: <FaMicrosoft />, color: "#00A4EF" },
    { name: "Google", logo: <FaGoogle />, color: "#4285F4" },
    { name: "Apple", logo: <FaApple />, color: "#888888" },
    { name: "Meta", logo: <FaFacebook />, color: "#0668E1" },
    { name: "Amazon", logo: <FaAmazon />, color: "#FF9900" },
    { name: "Spotify", logo: <FaSpotify />, color: "#1DB954" },
    { name: "Stripe", logo: <FaStripe />, color: "#008CDD" },
    { name: "AWS", logo: <FaAws />, color: "#FF9900" },
  ];

  return (
    <section className="relative w-full pt-2 lg:pt-4 pb-0 bg-white dark:bg-transparent overflow-hidden">

      {/*  Animation Style */}
      <style>{`
        @keyframes infiniteScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
          animation: infiniteScroll 35s linear infinite;
        }
        .animate-infinite-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Heading — stays constrained */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-4">
            TRUSTED PARTNERS
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#4d2442]">
            Top companies hiring our graduates
          </h2>
        </div>
      </div>

      {/* MARQUEE SECTION — full width */}
      <div className="w-full bg-[#f2f3f7] py-10 relative overflow-hidden">

        {/* overlay */}
        <div className="absolute inset-0 bg-gray-800/10 backdrop-blur-[2px]"></div>

        <div className="relative z-10 overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
          }}
        >
          <div className="flex w-max animate-infinite-scroll items-center gap-12">
            {[...companies, ...companies].map((company, index) => (
              <div
                key={index}
                className="flex items-center gap-3 min-w-[140px] justify-center group cursor-pointer"
              >
                {/* LOGO */}
                <div
                  className="text-4xl transition-all duration-300 group-hover:scale-125"
                  style={{
                    color: company.color,
                    filter: "none",
                    opacity: 1
                  }}
                >
                  {company.logo}
                </div>

                {/* NAME */}
                <span
                  className="text-sm font-semibold text-gray-900"
                  style={{ color: company.color }}
                >
                  {company.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section — full width */}
      <div className="w-full relative overflow-hidden bg-[#4d2442]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-12 px-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-6xl font-extrabold text-green-400 mb-2">
                <AnimatedCounter
                  target={stat.number}
                  suffix={stat.suffix}
                />
              </div>
              <p className="text-blue-100">{stat.label}</p>
            </div>
          ))}
        </div>
        <hr className="border-purple-200 dark:border-purple-700 mr-25 ml-25 " />
      </div>

    </section>
  );
}