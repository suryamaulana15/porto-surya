export type ExperienceEntry = {
  company: string;
  role: string;
  /** teks bebas, mis. "2023 - sekarang" */
  period: string;
  summary: string;
  /** hal konkret yang dikerjakan atau dipimpin */
  highlights: readonly string[];
};
