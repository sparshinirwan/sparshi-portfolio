export type GazeDirection = "center" | "right" | "left" | "up" | "down";

export interface DirectionalTrack {
  direction: Exclude<GazeDirection, "center">;
  label: string;
  available: boolean;
  frameCount: number;
  /** Function returning the frame URL for a 1-indexed frame number */
  frameUrl: (index: number) => string;
  missingNote: string;
}

/**
 * Central portrait gaze-track manifest.
 * Currently, only the neutral-to-right head turn exists inside the single
 * uploaded video (`0.50s` -> `2.75s` at 24fps, 54 genuine frames).
 *
 * To enable true 4-way tracking without CSS rotation or face mirroring,
 * drop the matching frame sequences under `/public/portrait-frames/{dir}/`
 * (or supply those directional videos to extract) and set `available: true`.
 */
export const portraitConfig = {
  width: 640,
  height: 360,
  neutralFrame: "/portrait-frames/right/frame_001.jpg",
  fallbackVideo: "/videos/sparshi-portrait.mp4",
  fallbackPoster: "/videos/sparshi-portrait-poster.jpg",
  deadzone: 0.08,
  /** Smoothing factor for exponential damping (higher = snappier, lower = calmer) */
  damping: 6.5,
  tracks: {
    right: {
      direction: "right",
      label: "Right",
      available: true,
      frameCount: 54,
      frameUrl: (i: number) =>
        `/portrait-frames/right/frame_${String(i).padStart(3, "0")}.jpg`,
      missingNote: "Active — extracted from supplied studio video (0.50s–2.75s).",
    },
    left: {
      direction: "left",
      label: "Left",
      available: false,
      frameCount: 0,
      frameUrl: (i: number) =>
        `/portrait-frames/left/frame_${String(i).padStart(3, "0")}.jpg`,
      missingNote:
        "Missing video state — record/generate a center-to-left head turn with stationary shoulders.",
    },
    up: {
      direction: "up",
      label: "Up",
      available: false,
      frameCount: 0,
      frameUrl: (i: number) =>
        `/portrait-frames/up/frame_${String(i).padStart(3, "0")}.jpg`,
      missingNote:
        "Missing video state — record/generate a slight center-to-up gaze/head tilt with stationary shoulders.",
    },
    down: {
      direction: "down",
      label: "Down",
      available: false,
      frameCount: 0,
      frameUrl: (i: number) =>
        `/portrait-frames/down/frame_${String(i).padStart(3, "0")}.jpg`,
      missingNote:
        "Missing video state — record/generate a slight center-to-down gaze/head tilt with stationary shoulders.",
    },
  } satisfies Record<Exclude<GazeDirection, "center">, DirectionalTrack>,
};

export const missingDirections = Object.values(portraitConfig.tracks).filter(
  (t) => !t.available
);
export const availableDirectionCount = Object.values(
  portraitConfig.tracks
).filter((t) => t.available).length;
