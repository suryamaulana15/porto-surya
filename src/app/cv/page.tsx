import type { Metadata } from "next";
import Image from "next/image";
import { PrintButton } from "@/components/print-button";
import { getCvPhone } from "@/config/env";
import {
  education,
  experience,
  otherProjects,
} from "@/modules/experience/experience.data";
import type { ExperienceEntry } from "@/modules/experience/experience.types";
import {
  contactLinks,
  mainSkills,
  profile,
  stackGroups,
} from "@/modules/profile/profile.data";

export const metadata: Metadata = {
  title: "CV",
  description: `CV ${profile.name}, ${profile.role}.`,
};

const otherSkills = stackGroups
  .filter((group) => group.name !== "Praktik")
  .flatMap((group) => group.items)
  .filter((item) => !mainSkills.includes(item));

function CvSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-6">
      <h2 className="break-after-avoid border-b border-border pb-1 text-[13px] tracking-wide text-primary uppercase">
        {title}
      </h2>
      <div className="mt-3 flex flex-col gap-4">{children}</div>
    </section>
  );
}

function CvEntry({ entry }: { entry: ExperienceEntry }) {
  return (
    <article className="break-inside-avoid">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-[14px] font-bold">
          {entry.role}, {entry.company}
        </h3>
        <p className="font-mono text-[12px] text-muted-foreground">
          {entry.period}
        </p>
      </div>
      <p className="mt-1 text-[12.5px] text-muted-foreground">
        {entry.summary}
      </p>
      {entry.highlights.length > 0 && (
        <ul className="mt-1.5 flex flex-col gap-1 text-[12.5px]">
          {entry.highlights.map((item) => (
            <li key={item} className="flex gap-2">
              <span aria-hidden className="text-primary">
                –
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default function CvPage() {
  const phone = getCvPhone();
  return (
    <main id="konten" className="cv min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-[210mm] px-5 py-8 md:px-8 print:max-w-none print:p-0">
        <div className="mb-6 flex justify-end print:hidden">
          <PrintButton>Cetak atau simpan PDF</PrintButton>
        </div>

        <header className="flex items-start justify-between gap-6">
          <div>
            <h1 className="text-[26px] leading-tight">{profile.name}</h1>
            <p className="mt-1 font-mono text-[13px] text-primary">
              {profile.role}
            </p>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[12.5px]">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="underline underline-offset-2">
                    {link.display}
                  </a>
                </li>
              ))}
              {phone && (
                <li>
                  <a href={phone.href} className="underline underline-offset-2">
                    {phone.display}
                  </a>
                </li>
              )}
              {profile.location && <li>{profile.location}</li>}
            </ul>
          </div>
          <Image
            src="/foto-surya.jpg"
            alt={`Foto ${profile.name}`}
            width={400}
            height={400}
            priority
            className="h-[34mm] w-[26mm] shrink-0 rounded-sm object-cover object-top"
          />
        </header>

        <CvSection title="Ringkasan">
          <p className="text-[12.5px]">
            {profile.cvSummary ?? profile.summary}
          </p>
        </CvSection>

        <CvSection title="Pengalaman">
          {experience.map((entry) => (
            <CvEntry key={`${entry.company}-${entry.period}`} entry={entry} />
          ))}
        </CvSection>

        <CvSection title="Proyek Lain">
          {otherProjects.map((entry) => (
            <CvEntry key={`${entry.company}-${entry.period}`} entry={entry} />
          ))}
        </CvSection>

        <CvSection title="Keahlian">
          <ul className="flex flex-col gap-1 text-[12.5px]">
            <li>
              <span className="font-bold">Utama: </span>
              {mainSkills.join(", ")}
            </li>
            <li className="text-muted-foreground">
              <span className="font-bold text-foreground">Lainnya: </span>
              {otherSkills.join(", ")}
            </li>
          </ul>
        </CvSection>

        <CvSection title="Pendidikan">
          <ul className="flex flex-col gap-1 text-[12.5px]">
            {education.map((entry) => (
              <li
                key={`${entry.institution}-${entry.period}`}
                className="flex flex-wrap justify-between gap-x-4"
              >
                <span>
                  <span className="font-bold">{entry.program}</span>,{" "}
                  {entry.institution}
                </span>
                <span className="font-mono text-[12px] text-muted-foreground">
                  {entry.period}
                </span>
              </li>
            ))}
          </ul>
        </CvSection>
      </div>
    </main>
  );
}
