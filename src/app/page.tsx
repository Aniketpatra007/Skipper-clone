import AIInputCard from "@/components/homeCards/AIInputCard";
import CardCourselParent from "@/components/homeCards/CardCourselParent";

import SpecialCard from "@/components/homeCards/SpecialCard";
import TemplateCard from "@/components/homeCards/TemplateCard";
import ThemeChange from "@/components/homeCards/ThemeChange";
import HeroContent from "@/components/landingPage/HeroContent";
import Navbar from "@/components/navbar/Navbar";

import React from "react";

const page = () => {
  return (
    <div>
      <Navbar />
      <HeroContent />
      <CardCourselParent />
      <TemplateCard />
      <SpecialCard />
      <AIInputCard />
      <ThemeChange />
      
    </div>
  );
};

export default page;
