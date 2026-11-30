import React from "react";
import AboutHeader from "./about_header";
import WhyUs from "./why_us";
import AboutValues from "./about_values";
import AboutCta from "./about_cta";

export default function AboutPage() {
  return (
    <div>
      <AboutHeader />
      <WhyUs />
      <AboutValues/>
      <AboutCta/>
    </div>
  );
}
