export type ShowcaseDecision = {
  /** keputusan arsitektur */
  decision: string;
  /** alasan memilihnya */
  reason: string;
};

export type ShowcaseEntry = {
  /** kebab-case, dipakai di URL /showcase/<slug> */
  slug: string;
  title: string;
  role: string;
  /** satu-dua kalimat untuk kartu dan metadata */
  summary: string;
  stack: readonly string[];
  problem: string;
  result: string;
  decisions: readonly ShowcaseDecision[];
  /** ukuran tim dan peran Surya */
  teamScale: string;
  /** path relatif di bucket R2, bukan URL penuh */
  video: string;
  poster: string;
};
