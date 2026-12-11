export type StackGroup = {
  name: string;
  items: readonly string[];
};

export type ContactLink = {
  label: string;
  href: string;
  /** teks yang ditampilkan di samping label */
  display: string;
};

export type Profile = {
  name: string;
  role: string;
  /** satu kalimat dampak, tampil di hero */
  headline: string;
  summary: string;
  /** Ringkasan khusus CV; bila kosong CV memakai summary. */
  cvSummary?: string;
  /** area keahlian singkat, tampil sebagai label mono */
  focus: readonly string[];
  /** hanya tampil di CV (/cv), tidak di beranda */
  photo?: string;
  /** kota domisili, hanya tampil di CV */
  location?: string;
};
