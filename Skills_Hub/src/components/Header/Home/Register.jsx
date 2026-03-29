import React from "react";

export default function App() {
    return (
        <section className="w-full relative z-0 py-10 md:py-14">
            <div className="flex items-center justify-center ">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 ">

                    {/* Ribbon Container with Background Image */}
                    <div className="relative w-full px-6 md:px-10 py-8 md:py-10 rounded-2xl flex flex-col lg:flex-row items-center justify-between gap-6 shadow-md overflow-hidden">

                        {/* Background Image */}
                        <div className="absolute inset-0">
                            <img
                                src="https://images.unsplash.com/photo-1518770660439-4636190af475"
                                alt="tech background"
                                className="w-full h-full object-cover"
                            />
                            {/* Dark Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-r from-[#612D53]/80 via-[#612D53]/60 to-transparent"></div>
                        </div>

                        {/* LEFT SIDE (Text) */}
                        <div className="relative z-10 w-full lg:w-1/2 text-left">
                            <h1 className="text-2xl md:text-4xl font-bold text-white leading-snug">
                                Ready to Shape your Future with Future Skills Hub
                            </h1>
                        </div>

                        {/* RIGHT SIDE (Buttons) */}
                        <div className="relative z-10 flex flex-col gap-3 w-full lg:w-auto items-start lg:items-end">

                            {/* WhatsApp Button with Icon */}
                            <a
                                href="https://wa.me/923169753567"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                                {/* WhatsApp SVG Icon */}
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

                            {/* Second Button */}
                            <button className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-sm font-semibold rounded-lg shadow-sm hover:shadow-md transition-all duration-200">
                                Get Free Consultation →
                            </button>

                        </div>
                    </div>
                    <div className="flex items-center justify-center">
                        <button className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-sm font-semibold rounded-lg shadow-sm hover:shadow-md transition-all duration-200 mt-4">
                            RECENT WORK
                        </button>
                    </div>
                    <div className="flex flex-col items-center justify-center text-center max-w-2xl mx-auto px-4">

                        {/* Heading */}
                        <h1 className="text-2xl md:text-4xl font-bold text-blue-900 dark:text-blue-900 mt-10">
                            How you Register with Future Skills Hub
                        </h1>

                        {/* Paragraph */}
                        <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base leading-relaxed mb-6">
                            Future Skills Hub is a leading provider of online courses and training programs.
                            We offer a wide range of courses to help you develop new skills and advance your career.
                            Our courses are designed to be flexible and convenient, allowing you to learn at your own pace.
                        </p>

                        {/* Button with Contact Icon */}
                        <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-sm font-semibold rounded-lg shadow-sm hover:shadow-md transition-all duration-200">

                            {/* Contact Icon (Message Icon) */}
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-5 h-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.77 9.77 0 01-4-.8L3 20l1.2-3.6A7.963 7.963 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                                />
                            </svg>

                            Contact With Us
                        </button>

                    </div>

                </div>
            </div>
        </section>
    );
}