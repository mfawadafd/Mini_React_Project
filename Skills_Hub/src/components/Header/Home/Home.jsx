"use client";

export default function HeroSaaS2() {
  return (
    <section className="relative w-full min-h-screen pt-28 lg:pt-32 pb-12 flex flex-col justify-center">

      {/* ── Animations ── */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-up        { animation: fadeUp 0.7s ease both; }
        .fade-up-d1     { animation-delay: 0.1s; }
        .fade-up-d2     { animation-delay: 0.25s; }
        .fade-up-d3     { animation-delay: 0.4s; }
        .fade-up-d4     { animation-delay: 0.55s; }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-14px); }
        }
        .float { animation: float 5s ease-in-out infinite; }
      `}</style>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h4 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-gray-900 dark:text-gray-900 mb-6 leading-tight fade-up">
              <span className="text-[#4d2442]">MASTER AI & CODING.</span>
              <br />
              <span className="text-green-600">
                BUILD THE FUTURE WITH US.
              </span>
              <br />

            </h4>

            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed fade-up fade-up-d1">
              Step into the world's most in-demand skills. At Future Skills Hub, we turn beginners into creators through hands-on, industry-focused learning.
            </p>

            <div className="flex flex-wrap gap-3 mb-8 mt-4 fade-up fade-up-d2">
              {[
                { dot: "bg-green-500 ", text: " AI-powered insights", color: "text-[#babecf]" },
                { dot: "bg-blue-500", text: " 10x faster deployment", color: "text-[#babecf]" },
                { dot: "bg-purple-500", text: " Enterprise security", color: "text-[#babecf]" },
                { dot: "bg-pink-500", text: " Real-time analytics", color: "text-[#babecf]" },
                { dot: "bg-orange-500", text: " Real-time analytics", color: "text-[#babecf]" },
              ].map((feature, index) => (
                <button
                  key={index}
                  className={`px-4 py-2 ${feature.color} font-semibold  rounded-xl border border-transparent transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lghover:border-green-500hover:bg-gradient-to-r hover:from-green-100 hover:to-green-200 font-sans cursor-pointer text-sm`}
                > <span className={`inline-block w-2 h-2 rounded-full ${feature.dot}`}></span>
                  {feature.text}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-8 fade-up fade-up-d3">
              <button className="w-full sm:w-auto px-8 py-4   bg-[#612D53] text-white font-semibold rounded-4xl shadow-lg transform hover:scale-105 transition-all duration-200 cursor-pointer">
                View All Courses
                <span className="ml-2">→</span>
              </button>
              <a
                href="https://wa.me/923169753567"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4  bg-green-500 text-white font-semibold rounded-4xl shadow-lg transform hover:scale-105 transition-all duration-200 cursor-pointer"
              >
                {/* WhatsApp Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.52 3.48A11.91 11.91 0 0012.06 0C5.48 0 .16 5.32.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.32-1.65a11.9 11.9 0 005.74 1.46h.01c6.58 0 11.9-5.32 11.9-11.9 0-3.18-1.24-6.17-3.45-8.43zM12.07 21.3a9.4 9.4 0 01-4.8-1.31l-.34-.2-3.75.98 1-3.66-.22-.37a9.36 9.36 0 01-1.43-5.03c0-5.18 4.22-9.4 9.41-9.4 2.51 0 4.87.98 6.64 2.76a9.33 9.33 0 012.76 6.63c0 5.19-4.22 9.4-9.4 9.4zm5.16-7.04c-.28-.14-1.65-.82-1.9-.91-.25-.09-.43-.14-.61.14-.18.28-.7.91-.86 1.1-.16.19-.32.21-.6.07-.28-.14-1.17-.43-2.23-1.38-.83-.74-1.38-1.65-1.54-1.93-.16-.28-.02-.43.12-.57.12-.12.28-.32.42-.48.14-.16.19-.28.28-.46.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.02-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.28-.96.94-.96 2.29 0 1.35.99 2.65 1.13 2.83.14.18 1.95 2.97 4.73 4.16.66.28 1.18.45 1.58.58.66.21 1.26.18 1.74.11.53-.08 1.65-.67 1.88-1.31.23-.64.23-1.19.16-1.31-.07-.12-.25-.19-.53-.33z" />
                </svg>

                Chat on WhatsApp
              </a>
            </div>

            {/* <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                            <div className="flex -space-x-2">
                                {[50, 51, 52].map((num) => (
                                    <img
                                        key={num}
                                        src={`https://picsum.photos/200?random=${num}`}
                                        alt="Customer"
                                        className="w-8 h-8 rounded-full ring-2 ring-white dark:ring-black"
                                    />
                                ))}
                            </div>
                           
                        </div> */}
          </div>

          <div className="order-1 lg:order-2 relative mt-6 md:-mt-8 lg:-mt-12 fade-up fade-up-d2">
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-br from-[#4d2442]/20 to-green-400/20 rounded-[2rem] blur-3xl opacity-60"></div>
              <div className="relative bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl p-4 border border-gray-100 float">
                <div className="flex items-center gap-3 mb-3 px-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <img
                  src="/public/image.png"
                  alt="Tech Coding Workspace"
                  width={700}
                  height={600}
                  className="w-full h-[300px] lg:h-[450px] object-cover rounded-2xl shadow-xl"
                />
                {/* Floating badge — bottom left */}
                {/* <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 border border-gray-100">
                  <div className="w-9 h-9 rounded-full bg-green-500 flex items-center justify-center text-white font-bold">✓</div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium">Students Enrolled</p>
                    <p className="text-base font-extrabold text-[#4d2442]">110+ Learners</p>
                  </div>
                </div> */}
                {/* Floating badge — top right */}
                {/* <div className="absolute -top-5 -right-5 bg-[#4d2442] rounded-2xl shadow-xl px-4 py-3">
                  <p className="text-white text-xs font-semibold">Since 2015</p>
                  <p className="text-green-400 text-base font-extrabold">10+ Years</p>
                </div> */}
              </div>
            </div>

            {/* <div className="absolute -top-4 -right-4 bg-white dark:bg-zinc-800 rounded-lg shadow-lg p-4 border border-gray-200 dark:border-zinc-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                  <span className="text-green-600 dark:text-green-400 text-lg">
                    📈
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    Revenue Up
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    +125% this month
                  </p>
                </div>
              </div>
            </div> */}

            {/* <div className="absolute -bottom-4 -left-4 bg-white dark:bg-zinc-800 rounded-lg shadow-lg p-4 border border-gray-200 dark:border-zinc-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600 dark:text-blue-400 text-lg">
                    👥
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    New Users
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    +2,847 today
                  </p>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
