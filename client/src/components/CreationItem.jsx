import React, { useState } from "react";
import Markdown from 'react-markdown'

const CreationItem = ({ item }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      onClick={() => setExpanded(!expanded)}
      className="p-4 max-w-5xl text-sm bg-[#111111] border border-gray-800 rounded-lg cursor-pointer"
    >
      <div className="flex justify-between items-center gap-4">
        <div>
          <h2>{item.prompt}</h2>
          <p>
            {item.type} - {new Date(item.created_at).toLocaleDateString()}
          </p>
        </div>
        <button className="bg-[#eff6ff] border border-[#bfdbfe] text-[#1e40af] px-4 rounded-full py-1">
          {item.type}
        </button>
      </div>

      {expanded && (
        <div>
          {item.type === "image" ? (
            <div>
              <img
                src={item.content}
                alt="image"
                className="mt-3 rounded-lg border border-gray-700 sm:w-full lg:w-[500px]"
              />
            </div>
          ) : (
            <div className="mt-3  overscroll-y-scroll text-sm text-slate-300">
              <div className="reset-tw"><Markdown>{item.content}</Markdown></div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CreationItem;
