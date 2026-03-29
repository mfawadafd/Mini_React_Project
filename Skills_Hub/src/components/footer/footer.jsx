import StepCard from "../Header/Home/StepCard";
import { FaWhatsapp, FaTwitter, FaInstagram, FaYoutube, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";

export default function ExactCTA() {

    const cards = [
        {
            icon: <FiPhone />,
            title: "CALL US",
            desc: "+44 12 124 3456",
        },
        {
            icon: <FiMail />,
            title: "EMAIL US",
            desc: "info@futureskillshub.com",
        },
        {
            icon: <FiMapPin />,
            title: "LOCATION",
            desc: "6245 Al Jubail Express Road\nAl Badia, Saudi Arabia",
        },
    ];

    return (
        <section className="w-full bg-[#5B1E4D] text-white pt-20 pb-10">

            {/* TOP CONTENT */}
            <div className="max-w-4xl mx-auto text-center px-4">

                <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                    Ready to Shape Your <br /> Future with Future Skill Hub?
                </h1>

                <p className="mt-4 text-white/80 text-lg">
                    Join 1,300+ Pakistani businesses that trust Swismax Solutions as their digital partner.
                </p>

                {/* BUTTONS */}
                <div className="flex flex-wrap justify-center gap-4 mt-8">

                    <button className="bg-white text-black px-6 py-3 rounded-lg flex items-center gap-2 font-medium">
                        View All Courses →
                    </button>

                    <button className="bg-green-500 px-6 py-3 rounded-lg flex items-center gap-2 font-medium">
                        <FaWhatsapp /> WhatsApp Now →
                    </button>

                    <button className="bg-[#3E1740] px-6 py-3 rounded-lg flex items-center gap-2 font-medium">
                        Client Reviews →
                    </button>

                </div>
            </div>

            {/* LINE */}
            <div className="max-w-5xl mx-auto mt-12 border-t border-white/20"></div>

            {/* CARDS */}
            <div className="max-w-6xl mx-auto px-4 mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">

                {cards.map((item, index) => (
                    <StepCard
                        key={index}
                        icon={item.icon}
                        title={item.title}
                        desc={item.desc}
                    />
                ))}

            </div>

            {/* BOTTOM LINE */}
            <div className="max-w-5xl mx-auto mt-10 border-t border-white/20"></div>

            {/* FOOTER */}
            <div className="max-w-6xl mx-auto px-4 mt-6 flex flex-col md:flex-row items-center justify-between gap-4">

                {/* SOCIAL ICONS */}
                <div className="flex gap-4 text-white text-lg">
                    <FaTwitter />
                    <FaInstagram />
                    <FaWhatsapp />
                    <FaYoutube />
                    <FaFacebookF />
                    <FaLinkedinIn />
                </div>

                {/* COPYRIGHT */}
                <p className="text-sm text-white/70 text-center">
                    Copyrights 2025 © Future Skills Hub, Designed & Developed by Swismax Solutions
                </p>

            </div>

        </section>
    );
}