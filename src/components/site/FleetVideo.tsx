import { useState } from "react";
import { useLanguage } from "../../i18n";

const fleetVideoId = "XZEH4UX8LFk";

export function FleetVideo({ priority = false }: { priority?: boolean }) {
  const { t } = useLanguage();
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="demo-video">
      {playing ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${fleetVideoId}?rel=0`} title={t("Video tour of the Fleet Platform demo")} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      ) : (
        <a className="demo-video-load" href={`https://www.youtube.com/watch?v=${fleetVideoId}`} onClick={(event) => { event.preventDefault(); setPlaying(true); }}>
          <img src="/media/fleet-platform-poster.webp" alt={t("Fleet Platform live map of Singapore with a cargo temperature alert")} width="1280" height="720" loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />
          <span>{t("Load the video from YouTube")}</span>
        </a>
      )}
      <figcaption>{t("A two-minute tour of the demo, narrated in English with captions. All data is simulated. The player connects to YouTube only after you choose to load it.")}</figcaption>
    </figure>
  );
}
