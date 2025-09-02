import React from "react";
import { AiToolsData } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";

const AITools = () => {
  const navigate = useNavigate();
  const { user } = useUser();
  return (
    <div className="bg-black px-4 sm:px-20 xl:px-32 py-24">
      <div className="text-center">
        <h2 className="text-secondary text-[42px] font-semibold">
          Powerful AI Tools
        </h2>

        <p className="text-white max-w-lg mx-auto">
          Everything you need to create, enhance, and optimize your content with
          cutting-edge AI technology.
        </p>
      </div>
      <div className="flex flex-wrap mt-10 justify-center">
        {AiToolsData.map((tool, index) => (
          <div
            key={index}
            className="p-8 m-4 max-w-xs rounded-lg bg-[#151515c4] hover:translate-y-1 transition-all duration-200 cursor-pointer text-white hover:bg-[#313131]"
            onClick={() => user && navigate(tool.path)}
          >
            <tool.Icon
              className="w-12 h-12 p-3 rounded-xl"
              style={{
                background: `linear-gradient(to bottom, ${tool.bg.form}, ${tool.bg.to})`,
              }}
            />
            <h3 className="mt-6 mb-3 text-lg font-semibold">{tool.title}</h3>
            <p className="text-gray-400 text-sm max-w-[95%]">
              {tool.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AITools;
