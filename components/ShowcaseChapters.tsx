"use client";

import { useEffect } from "react";

type Chapter = { id: string; label: string; start: number };

// Keep the original chapter fragments useful as links to the table without JS.
// Seeking alone must never start playback or change the buyer's audio settings.
function seek(chapter: Chapter) {
  const video = document.getElementById("rigid-showcase");
  if (!(video instanceof HTMLVideoElement) || video.error) return;
  video.currentTime = chapter.start;
  video.focus({ preventScroll: true });
  video.scrollIntoView({ block: "center", behavior: "instant" });
}

export default function ShowcaseChapters({ chapters }: { chapters: Chapter[] }) {
  useEffect(() => {
    const onHash = () => {
      const chapter = chapters.find(item => "#" + item.id === window.location.hash);
      if (chapter) seek(chapter);
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [chapters]);

  return (
    <nav aria-label="Jump to a chapter" className="showcase-jumps">
      {chapters.map(chapter => (
        <a key={chapter.id} href={"#" + chapter.id} onClick={event => {
          if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey || event.button !== 0) return;
          // Prevent the browser from scrolling past the player to the fallback row.
          event.preventDefault();
          if (window.location.hash !== "#" + chapter.id) {
            window.history.pushState(window.history.state, "", "#" + chapter.id);
          }
          seek(chapter);
        }}>
          <span>0:{String(chapter.start).padStart(2, "0")}</span> {chapter.label}
        </a>
      ))}
    </nav>
  );
}
