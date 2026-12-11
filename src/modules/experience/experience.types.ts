export type ExperienceEntry = {
  company: string;
  role: string;
  /** teks bebas, mis. "2023 - sekarang" */
  period: string;
  summary: string;
  /** hal konkret yang dikerjakan atau dipimpin */
  highlights: readonly string[];
  /** tautan aktif proyek, bila ada */
  href?: string;
};

export type EducationEntry = {
  institution: string;
  program: string;
  /** teks bebas, mis. "2014 - 2018" */
  period: string;
};
