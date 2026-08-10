import type { ImageKey } from "./images";

/**
 * Dining experiences. Copy lives in the dictionary (`dict.experience.items`)
 * so it stays with the rest of the site's prose; this file carries only the
 * structural pairing of an experience to its image slot and its route.
 */

export type ExperienceId = "private-dining" | "the-perfect-dinner" | "group-dining";

export type Experience = {
  id: ExperienceId;
  image: ImageKey;
  /** Anchor within the experience page. */
  anchor: string;
};

export const experiences: readonly Experience[] = [
  { id: "private-dining", image: "experiencePrivate", anchor: "private-dining" },
  { id: "the-perfect-dinner", image: "experienceDinner", anchor: "the-perfect-dinner" },
  { id: "group-dining", image: "experienceGroup", anchor: "group-dining" },
] as const;


