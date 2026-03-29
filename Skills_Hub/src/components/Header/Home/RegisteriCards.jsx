import React from "react";
import StepCard from "./StepCard";

const StepsSection = () => {


    const steps = [
        { number: "01", title: "Choose Your Course", buttonText: "Explore All Courses" },
        { number: "02", title: "Enroll And Start", buttonText: "Get Started" },
        { number: "03", title: "Build Real Skills", buttonText: "View Programs" },
    ];

    return (
        <div className="w-full py-10">

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 w-full max-w-6xl px-4 sm:px-6 mx-auto">

                {steps.map((step, index) => (
                    <StepCard
                        key={index}
                        number={step.number}
                        title={step.title}
                        buttonText={step.buttonText}
                    />
                ))}

            </div>

        </div>
    );
};

export default StepsSection;