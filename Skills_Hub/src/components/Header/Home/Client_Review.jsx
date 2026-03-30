import React, { useState } from "react";
import StepCard from "./StepCard";

export default function HeroSaaS1() {
    const [startIndex, setStartIndex] = useState(0);

    const cardsData = [
        {
            number: "01",
            title: "Fast Delivery",
            desc: "We deliver projects quickly without compromising quality.",
            rating: "5"
        },
        {
            number: "02",
            title: "Modern Design",
            desc: "Clean and modern UI/UX for better user experience.",
            rating: "5"
        },
        {
            number: "03",
            title: "24/7 Support",
            desc: "Our team is always ready to help you anytime.",
            rating: "5"
        },
        {
            number: "04",
            title: "Highly Customizable",
            desc: "Everything is tailored exactly to your specific needs.",
            rating: "5"
        },
        {
            number: "05",
            title: "Secure Architecture",
            desc: "Top-tier security standards built into the core.",
            rating: "5"
        },
        {
            number: "06",
            title: "Detailed Analytics",
            desc: "Get insights and metrics clearly presented.",
            rating: "5"
        },
    ];

    const handlePrev = () => {
        setStartIndex((prev) => Math.max(0, prev - 1));
    };

    const handleNext = () => {
        setStartIndex((prev) => Math.min(cardsData.length - 3, prev + 1));
    };

    const visibleCards = cardsData.slice(startIndex, startIndex + 3);

    return (
        <section className="relative w-full bg-white">

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 bg-gradient-to-r from-[#612D53]/50 to-[#612D53]/10  mt-10 rounded-sm">

                {/* Heading */}
                <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1 text-[#5c1c00]  rounded-full text-sm font-medium mb-8 border-2 hover:border-2 hover:border-red-500 transition-all duration-300">
                        Client Review
                    </div>

                    <h4 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                        <span className="text-[#612D53]">
                            What Our Client {" "}
                        </span>
                        <span className="text-green-500">
                            Says About Us
                        </span>
                    </h4>

                    <p className="text-xl text-gray-600 dark:text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                        We don't just build websites, we build experiences.
                        We don't just build websites, we build experiences.
                        We don't just build websites, we build experiences.
                    </p>
                </div>

                {/* Cards Section 🔥 */}
                <div className="grid md:grid-cols-3 gap-6 mt-10">
                    {visibleCards.map((card, index) => (
                        <StepCard
                            key={startIndex + index}
                            number={card.number}
                            title={card.title}
                            desc={card.desc}
                            rating={card.rating}
                        />
                    ))}
                </div>

                {/* Navigation Buttons (only show if > 3 cards) */}
                {cardsData.length > 3 && (
                    <div className="flex justify-center items-center gap-6 mt-12">
                        <button
                            onClick={handlePrev}
                            disabled={startIndex === 0}
                            className={`p-4 rounded-full flex items-center justify-center transition-all duration-300 ${startIndex === 0
                                ? "bg-gray-200 text-gray-400 cursor-not-allowed dark:bg-gray-800 dark:text-gray-600"
                                : "bg-blue-600 text-white hover:bg-blue-700 shadow-lg transform hover:-translate-x-1"
                                }`}
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>

                        {/* Pagination Dots (Optional, but looks nice) */}
                        <div className="flex items-center gap-2">
                            {Array.from({ length: cardsData.length - 2 }).map((_, idx) => (
                                <div
                                    key={idx}
                                    className={`h-2 rounded-full transition-all duration-300 ${idx === startIndex ? "w-6 bg-blue-600" : "w-2 bg-gray-300 dark:bg-gray-700"
                                        }`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={handleNext}
                            disabled={startIndex >= cardsData.length - 3}
                            className={`p-4 rounded-full flex items-center justify-center transition-all duration-300 ${startIndex >= cardsData.length - 3
                                ? "bg-gray-200 text-gray-400 cursor-not-allowed dark:bg-gray-800 dark:text-gray-600"
                                : "bg-blue-600 text-white hover:bg-blue-700 shadow-lg transform hover:translate-x-1"
                                }`}
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                )}

            </div>

        </section>
    );
}
