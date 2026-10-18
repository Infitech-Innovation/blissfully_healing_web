"use client";

import { useEffect } from "react";

export default function Reveal() {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(".return-temple [data-reveal]");

    if (!("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("seen", "return-seen"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("return-reveal-pending");
        entry.target.classList.add("seen", "return-seen");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0 });

    sections.forEach((section) => {
      section.classList.add("return-reveal-pending");
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
      sections.forEach((section) => section.classList.remove("return-reveal-pending"));
    };
  }, []);

  return null;
}
