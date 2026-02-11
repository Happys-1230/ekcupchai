import { FaStar } from "react-icons/fa";
import logo from '../assets/logo.png';

const Hero = () => {
    return (
      <section className="relative w-full px-4 sm:px-8 text-center bg-[#f5f1ee] overflow-hidden pt-100px min-h-screen">

        {/* Main Content */}
        <div className="relative z-50 flex flex-col justify-center items-center w-full max-w-3xl mx-auto px-2 sm:px-4 min-h-[calc(100vh-150px)]">

            {/*Star Line */}
            <div className="flex flex-wrap justify-center items-center gap-1 text-sm font-medium text-chaiBrown mb-8 sm:mb-12">
                {Array(5).fill(0).map((_, i) => {
                    return (
                        <FaStar key={i} />

                    );  
                })}
                <snap className="ml-2">Loved by 1,000,000+ chai supporters</snap>
            </div>

            {/* Main heading */}
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-extrabold text-black leading-tight mb-6 text-center">Create More. <br />
            <span className="logo-font text-chaiBrown">Chai more</span>
            </h1>

            {/* Sub Heading */}
            <p className="text-base sm:text-xl text-gray-500 mb-18 tracking-wide text-center px-2 sm:px-0">Serving content? Let your fan serve the chai. It`s simpler than you think.</p>

            {/* Button with logo */}
            <div className="relative inline-block group mb-6 sm:mb-8">
                <img src={logo} 
                alt="chai-logo" 
                className="w-14 h-14 absolute z-10 -top-7 -left-3 rotate-[-10deg]
                group-hover:top-9 group-hover:left-1/2 group-hover:-translate-x-1/2 group-hover:-translate-y-1/2 group-hover:rotate-0
                group-focus:top-9 group-focus:left-1/2 group-focus:-translate-x-1/2 group-focus:-translate-y-1/2 group-focus:rotate-0
                group-active:top-9 group-active:left-1/2 group-active:-translate-x-1/2 group-active:-translate-y-1/2 group-active:rotate-0"
                />
                <a href="/singup" className="inline-block bg-chaiBrown text-white font-bold text-lg sm:text-xl px-10 sm:px-12 py-4 sm:py-5 rounded-full border-2
                border-[#BB591C] shadow-[7px_5px_56px_-20px_#BB591C] hover:bg-[#BB591C] hover:shadow-[7px_5px_66px_-10px_#BB591C] transition duration-300 ease-in-out relative overflow-hidden">
                <span className="group-hover:opacity-0 transition-opacity duration">
                    GET STARTED
                </span>
                </a>
            </div>

            {/* Bottom tag line */}
            <p className="text-xs sm:text-sm text-gray-500 max-w-md lg:max-w-lg sm:px-12 mx-auto text-center leading-relaxed">Setting up your chai page takes less time than boiling water!</p>
        </div>
      </section>
    );
};

// Card Component
// const card = ({name, suppoters, avatar}) =>

export default Hero;