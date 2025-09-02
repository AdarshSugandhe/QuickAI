import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";


const Hero = () => {
  const navigate = useNavigate()

  return (
    <div className="p-4 sm:px-20 xl:px-32 relative inline-flex flex-col w-full justify-center bg-gradient-to-b from-stone-800 to-black min-h-screen">
      <div className="text-center mb-6">
        <h1 className="text-3xl sm:text-5xl md:text-6xl 2xl:text-7xl font-semibold mx-auto leading-[1.2] text-secondary">
          Create amazing content <br />
          with <span className="text-primary">AI tools</span>
        </h1>
        <p className="text-white">
          Unlock your creativity with our AI-powered tools designed to help you generate stunning images, engaging text, and more in seconds.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 text-sm max-sm:text-xs">
        <button onClick={() => navigate('/ai')} className="bg-primary text-white px-10 py-3 rounded-lg hover:scale-102 active:scale-95 transition cursor-pointer">
          Start creating now
        </button>
        <button className="bg-primary text-white px-10 py-3 rounded-lg hover:scale-102 active:scale-95 transition cursor-pointer">
          Watch demo
        </button>
      </div>

      <div className="flex items-center gap-4 mx-auto text-white mt-6">
        <img src={assets.user_group} alt="" className="h-8" /> Trusted by 10k+ people
      </div>
    </div>
  );
};

export default Hero;
