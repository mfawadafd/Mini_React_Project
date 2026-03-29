import React from "react";

export default function Courses() {
    const cards = [
        {
            title: "Full-Stack Web Development",
            description: "Learn building scalable applications step-by-step from zero to hero.",
            image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        },
        {
            title: "Data Science & AI",
            description: "Master machine learning models to extract insights from raw data.",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        },
        {
            title: "Mobile App Development",
            description: "Build robust, cross-platform mobile apps for iOS and Android smoothly.",
            image: "https://images.unsplash.com/photo-1526498460520-4c246339dccb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        }
    ];

    return (
        <section className="w-full relative z-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Unified Background Block mapping directly with width of Stats component */}
                <div className="w-full bg-[#4d2442] pt-10 pb-16 md:pt-16 md:pb-24 rounded-b-3xl flex flex-col items-center justify-center">

                    {/* Header Section */}
                    <div className="flex flex-col text-center mb-10 md:mb-14 px-4">
                        <h1 className="max-w-4xl text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
                            Explore Tech Courses
                        </h1>
                        <p className="text-lg md:text-xl text-blue-100/90 max-w-2xl mx-auto">
                            Discover a wide variety of courses designed to help you build real-world experience and accelerate your career growth in the tech industry.
                        </p>
                    </div>

                    {/* 3 Modern Cards Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10 w-full max-w-7xl mx-auto px-4 lg:px-10">
                        {cards.map((card, index) => (
                            <div
                                key={index}
                                className="group flex flex-col h-full bg-white dark:bg-zinc-900/40 backdrop-blur-sm rounded-3xl border border-gray-100 dark:border-zinc-800 shadow-[0_15px_35px_-10px_rgba(0,0,0,0.06)] dark:shadow-[0_15px_35px_-10px_rgba(0,0,0,0.6)] overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
                            >
                                {/* Image Container */}
                                <div className="w-full h-48 sm:h-56 md:h-64 overflow-hidden relative flex-shrink-0">
                                    <div className="absolute inset-0 bg-indigo-600/10 dark:bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                                    <img
                                        src={card.image}
                                        alt={card.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                    />
                                </div>

                                {/* Info Container */}
                                <div className="w-full flex-grow flex flex-col justify-between p-5 sm:p-6 lg:p-7 relative bg-white dark:bg-transparent z-20">
                                    <div>
                                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300 mb-2 leading-snug">
                                            {card.title}
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-[15px] leading-relaxed">
                                            {card.description}
                                        </p>
                                    </div>

                                    {/* Action Arrow */}
                                    <div className="flex items-center text-indigo-600 dark:text-indigo-400 font-bold mt-2 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors">
                                        <span className="text-xs sm:text-sm uppercase tracking-wider">Explore Course</span>
                                        <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* View All Courses Button */}
                    <div className="w-full flex items-center justify-center mt-12 px-4 mb-4">
                        <button className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200 cursor-pointer flex items-center justify-center">
                            View All Courses
                            <span className="ml-2">→</span>
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
}
