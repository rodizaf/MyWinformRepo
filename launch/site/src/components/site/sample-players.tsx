import { useEffect, useRef, useState, type CSSProperties } from "react";
import { SAMPLE_TRACKS, type SampleTrack } from "../../content";
import { PauseIcon, PlayIcon } from "./icons";

function formatTime(seconds: number) {
  const s = Math.max(0, Math.floor(seconds || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function TrackCard({
  track,
  activeId,
  onActivate,
}: {
  track: SampleTrack;
  activeId: string | null;
  onActivate: (id: string) => void;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(track.duration);

  // Only one sample plays at a time.
  useEffect(() => {
    const audio = audioRef.current;
    if (audio && activeId !== track.id && !audio.paused) audio.pause();
  }, [activeId, track.id]);

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    onActivate(track.id);
    setStarted(true);
    setFailed(false);
    setLoading(true);
    try {
      await audio.play();
    } catch {
      setLoading(false);
      setFailed(true);
    }
  }

  function seek(value: number) {
    const audio = audioRef.current;
    setTime(value);
    setStarted(true);
    if (audio) audio.currentTime = value;
  }

  const progress = duration > 0 ? Math.min(100, (time / duration) * 100) : 0;
  const label = playing ? `השהיית השיר ${track.title}` : `השמעת השיר ${track.title}`;

  return (
    <li className={`smp-card${playing ? " is-playing" : ""}`}>
      <div className="smp-media">
        <img
          src={track.image}
          alt={track.alt}
          width={800}
          height={604}
          loading="lazy"
          decoding="async"
          className="smp-img"
        />
        <button type="button" className="smp-btn" onClick={toggle} aria-label={label}>
          {playing ? <PauseIcon aria-hidden="true" /> : <PlayIcon aria-hidden="true" />}
          {loading ? <span className="smp-btn-ring" aria-hidden="true" /> : null}
        </button>
      </div>
      <div className="smp-body">
        <h3 className="smp-title">{track.title}</h3>
        <p className="smp-meta">
          {failed ? "לא הצלחנו לטעון את השיר. נסו שוב בעוד רגע." : track.meta}
        </p>
        <div className="smp-bar">
          <input
            type="range"
            className="smp-range"
            min={0}
            max={Math.round(duration)}
            step={1}
            value={Math.min(time, duration)}
            onChange={(e) => seek(Number(e.currentTarget.value))}
            aria-label={`מיקום בשיר ${track.title}`}
            aria-valuetext={`${formatTime(time)} מתוך ${formatTime(Math.round(duration))}`}
            style={{ "--p": `${progress}%` } as CSSProperties}
          />
          <span className="smp-times" aria-hidden="true">
            <span>{formatTime(started ? time : 0)}</span>
            <span>{formatTime(Math.round(duration))}</span>
          </span>
        </div>
      </div>
      <audio
        ref={audioRef}
        src={track.src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPlaying={() => setLoading(false)}
        onWaiting={() => setLoading(true)}
        onPause={() => {
          setPlaying(false);
          setLoading(false);
        }}
        onEnded={() => {
          setPlaying(false);
          setTime(0);
        }}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
        }}
        onError={() => {
          setLoading(false);
          setPlaying(false);
          setFailed(true);
        }}
      />
    </li>
  );
}

type SamplePlayersProps = { tracks?: SampleTrack[]; title?: string; lead?: string };

export function SamplePlayers({
  tracks = SAMPLE_TRACKS,
  title = "איך זה נשמע",
  lead = "שלושה שירים שהכנו כדוגמה, כל אחד לרגע אחר. לחצו על הכפתור והקשיבו.",
}: SamplePlayersProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const single = tracks.length === 1;

  return (
    <section className="smp" id="samples" aria-labelledby="samples-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="samples-title" className="h2">
            {title}
          </h2>
          <p className="lead">{lead}</p>
        </div>
        <ul className={`smp-grid${single ? " smp-grid--single" : ""}`}>
          {tracks.map((track) => (
            <TrackCard key={track.id} track={track} activeId={activeId} onActivate={setActiveId} />
          ))}
        </ul>
        <p className="smp-note">
          {single
            ? "* זה שיר לדוגמה. השמות והסיפור בו בדויים, והמילים, המוזיקה, השירה והתמונה נוצרו בעזרת כלי AI."
            : "* אלה שירים לדוגמה. השמות והסיפורים בהם בדויים, והמילים, המוזיקה, השירה והתמונות נוצרו בעזרת כלי AI."}
        </p>
      </div>
    </section>
  );
}
