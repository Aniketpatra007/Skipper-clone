/* eslint-disable @next/next/no-img-element */
import React from "react";
import MinimalCard, {
  MinimalCardContent,
  MinimalCardDescription,
  MinimalCardFooter,
  MinimalCardImage,
  MinimalCardTitle,
} from "../ui/minimal-card";
import { IceCreamCone } from "lucide-react";

const TemplateCard = () => {
  return (
    <div className="flex justify-center items-center gap-9 px-96 mt-10">
      {/* <div className="min-h-[500px] p-4  flex flex-col justify-center border border-dashed rounded-lg space-y-4">
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, key) => (
            <MinimalCard key={key}>
              <MinimalCardImage src="/basic-img.png" alt='' />
              <MinimalCardTitle>{card.title}</MinimalCardTitle>
              <MinimalCardDescription>
                {card.description}
              </MinimalCardDescription>
            </MinimalCard>
          ))}
        </div>
      </div> */}
      <div className="mx-auto max-w-4xl rounded-[24px] border dark:border-white/20 border-black/5 p-2 shadow-sm ">
        <div className="relative rounded-[24px] border border-black/5 dark:border-white/20 bg-neutral-800/10 dark:bg-white/10 p-2 shadow-sm ">
          <button className="flex gap-2 rounded-full px-2 py-1 ring-[.5px] ring-gray-400 dark:bg-neutral-700 ml-6 mt-5 ">
            <IceCreamCone color="#404040" fill="#d2f583" />
            <p className="font-semibold pr-1">Templates</p>
          </button>
          <div className="flex gap-4 py-4 px-3">
            <MinimalCard className="shadow-black/10">
              <MinimalCardImage src="/images/gif1.gif" alt="" />
              <MinimalCardTitle>Landing Page</MinimalCardTitle>
              <MinimalCardDescription>
                Modern landing page template featuring Framer Motion animations,
                custom navigation components, and responsive design optimized
                for conversions.
              </MinimalCardDescription>
            </MinimalCard>
            <MinimalCard className="shadow-black/10">
              <MinimalCardImage src="/images/gif2.gif" alt="" />
              <MinimalCardTitle>Manifest</MinimalCardTitle>
              <MinimalCardDescription>
                Vector embedding solution for building Perplexity-style AI
                applications with RAG retrieval, real-time source citations, and
                pgvector search functionality.
              </MinimalCardDescription>
            </MinimalCard>
            <MinimalCard className="shadow-black/10">
              <MinimalCardImage src="/images/gif3.gif" alt="" />
              <MinimalCardTitle>Dev Portfolio</MinimalCardTitle>
              <MinimalCardDescription>
                Comprehensive SEO analysis tool with web crawling, performance
                testing, and AI-powered optimization recommendations for website
                improvement.
              </MinimalCardDescription>
            </MinimalCard>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateCard;
