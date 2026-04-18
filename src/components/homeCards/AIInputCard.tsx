import React from "react";
import AiInput from "../ui/ai-input";
import BadgeButton from "../ui/badge-button";

const AIInputCard = () => {
  return (
    <div className="mx-auto max-w-4xl rounded-[24px] border dark:border-white/20 border-black/5 p-2 shadow-sm ">
      <div className="relative rounded-[24px] border border-black/5 dark:border-white/20 bg-neutral-800/10 dark:bg-white/10 p-2 shadow-sm ">
        <BadgeButton>Latest Component</BadgeButton>
        <h2 className="text-3xl mx-3 mt-1 font-bold">AI Input</h2>
        <h5 className="text-lg mx-3  mb-1 text-neutral-400">Seamless AI Chat Input box</h5>
        <AiInput />
      </div>
    </div>
  );
};

export default AIInputCard;
