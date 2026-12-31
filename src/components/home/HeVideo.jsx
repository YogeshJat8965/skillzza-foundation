import { useEffect, useRef, useState } from 'react';
import { PiPauseFill, PiPlayFill, PiSpeakerHighFill, PiSpeakerSlashFill } from 'react-icons/pi';

// Looping clip in place of the campus photo. It starts muted (browsers only autoplay silent
// video) and plays only while on screen, never on its own when the visitor asks for reduced
// motion. Two buttons: play/pause, and sound on/off.
export default function HeVideo({ src, poster, ratio }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [wanted, setWanted] = useState(
    () => typeof window === 'undefined' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && wanted) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [wanted]);

  const togglePlay = () => {
    const v = ref.current;
    if (playing) {
      v.pause();
      setWanted(false);
    } else {
      setWanted(true);
      v.play().catch(() => {});
    }
  };

  const toggleSound = () => {
    const v = ref.current;
    v.muted = !v.muted;
    setMuted(v.muted);
    // turning the sound on also starts the clip
    if (!v.muted && v.paused) {
      setWanted(true);
      v.play().catch(() => {});
    }
  };

  return (
    <>
      <video
        ref={ref}
        className="he-video"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        style={{ aspectRatio: ratio }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
      />
      <div className="he-video-controls">
        <button
          type="button"
          className="he-video-btn"
          aria-label={playing ? 'Pause video' : 'Play video'}
          onClick={togglePlay}
        >
          {playing ? <PiPauseFill aria-hidden="true" /> : <PiPlayFill aria-hidden="true" />}
        </button>
        <button
          type="button"
          className="he-video-btn"
          aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
          aria-pressed={!muted}
          onClick={toggleSound}
        >
          {muted ? <PiSpeakerSlashFill aria-hidden="true" /> : <PiSpeakerHighFill aria-hidden="true" />}
        </button>
      </div>
    </>
  );
}
