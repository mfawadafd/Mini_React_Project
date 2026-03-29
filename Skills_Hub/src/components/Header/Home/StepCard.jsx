import React from "react";

const StepCard = ({ number, title, desc, rating = 0, buttonText, icon }) => {
    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-center hover:shadow-xl transition duration-300">
            {/* Icon */}
            {icon && (
                <div className="flex items-center justify-center w-14 h-14 mx-auto bg-[#4A1D44] rounded-lg text-white text-2xl mb-4">
                    {icon}
                </div>
            )}

            {/* Number */}
            {number && (
                <div className="flex items-center justify-center w-12 h-12 mx-auto bg-blue-600 text-white rounded-full text-lg font-bold mb-4">
                    {number}
                </div>
            )}

            {/* Title */}
            <h3 className="text-lg font-semibold mt-4 text-gray-900 dark:text-white">
                {title}
            </h3>

            {/* Description */}
            {desc && (
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    {desc}
                </p>
            )}

            {/* Button */}
            {buttonText && (
                <button className="mt-4 w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-sm font-semibold rounded-lg shadow-sm hover:shadow-md transition-all duration-200">
                    {buttonText}
                </button>
            )}

            {/* ⭐ Stars */}
            {rating > 0 && (
                <div className="flex justify-center mt-3">
                    {Array.from({ length: Number(rating) }).map((_, i) => (
                        <span key={i} className="text-yellow-400 text-lg">★</span>
                    ))}
                </div>
            )}

        </div>
    );
};

export default StepCard;