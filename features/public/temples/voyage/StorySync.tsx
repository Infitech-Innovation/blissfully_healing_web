"use client";

import { useEffect } from "react";

export default function StorySync() {
  useEffect(() => {
    const chapters = Array.from(document.querySelectorAll<HTMLElement>("[data-voyage-chapter]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const viewportHeight = window.innerHeight;
      chapters.forEach((chapter) => {
        const bounds = chapter.getBoundingClientRect();
        const distance = Math.abs(bounds.top + bounds.height / 2 - viewportHeight / 2);
        chapter.style.setProperty("--op", String(Math.max(0, 1 - distance / (viewportHeight * 0.82))));
      });
      document.documentElement.style.setProperty("--p", String(window.scrollY));
    };

    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    update();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      document.documentElement.style.removeProperty("--p");
    };
  }, []);

  return null;
}
