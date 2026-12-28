import { useEffect, useRef } from "react";
import { CLIP_SAMPLE } from "../../content";

/** The sample clip under the packages. It never plays over a song, and a song never plays over it. */
export function ClipSample() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const onPlay = (event: Event) => {
      const video = videoRef.current;
      if (!video || event.target === video) return;
      if (event.target instanceof HTMLMediaElement) video.pause();
    };
    // "play" does not bubble, so listen in the capture phase.
    document.addEventListener("play", onPlay, true);
    return () => document.removeEventListener("play", onPlay, true);
  }, []);

  return (
    <div className="prc-demo" id="clip-sample">
      <video
        ref={videoRef}
        className="prc-demo-video"
        src={CLIP_SAMPLE.src}
        poster={CLIP_SAMPLE.poster}
        width={CLIP_SAMPLE.width}
        height={CLIP_SAMPLE.height}
        controls
        playsInline
        preload="none"
        aria-label={CLIP_SAMPLE.label}
        onPlay={() => {
          for (const audio of document.querySelectorAll("audio")) audio.pause();
        }}
      />
      <div className="prc-demo-text">
        <h3 className="prc-demo-title">{CLIP_SAMPLE.title}</h3>
        <p>{CLIP_SAMPLE.text}</p>
        <p className="prc-demo-note">{CLIP_SAMPLE.note}</p>
      </div>
    </div>
  );
}
