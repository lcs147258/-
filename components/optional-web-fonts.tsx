"use client";

import { useEffect } from "react";

const FONT_STYLESHEET =
  "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&family=Noto+Serif+SC:wght@400;600;700&display=swap";

export function OptionalWebFonts() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONT_STYLESHEET;
    link.media = "print";
    const apply = () => {
      link.media = "all";
    };
    link.addEventListener("load", apply);
    document.head.appendChild(link);
    return () => {
      link.removeEventListener("load", apply);
      link.remove();
    };
  }, []);

  return null;
}
