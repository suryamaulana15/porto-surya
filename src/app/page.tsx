import { Section } from "@/components/section";
import { getMediaBaseUrl } from "@/config/env";
import { ExperienceList } from "@/modules/experience/components/experience-list";
import { EducationList } from "@/modules/experience/components/education-list";
import {
  education,
  experience,
  otherProjects,
} from "@/modules/experience/experience.data";
import { ContactForm } from "@/modules/contact/components/contact-form";
import { Hero } from "@/modules/profile/components/hero";
import { ContactLinks } from "@/modules/profile/components/contact-links";
import { StackGroups } from "@/modules/profile/components/stack-groups";
import {
  contactLinks,
  profile,
  stackGroups,
} from "@/modules/profile/profile.data";
import { ShowcaseList } from "@/modules/showcase/components/showcase-list";
import { showcase } from "@/modules/showcase/showcase.data";

export default function Page() {
  return (
    <main id="konten">
      <Hero profile={profile} />
      <Section id="stack" title="Stack">
        <StackGroups groups={stackGroups} />
      </Section>
      <Section id="showcase" title="Showcase">
        <ShowcaseList entries={showcase} mediaBaseUrl={getMediaBaseUrl()} />
      </Section>
      <Section id="pengalaman" title="Pengalaman">
        <ExperienceList entries={experience} />
        <h3 className="mt-12">Proyek Lain</h3>
        <p className="mt-2 mb-6 max-w-prose text-muted-foreground">
          Dikerjakan di luar pekerjaan tetap, pada waktu di luar jam kerja.
        </p>
        <ExperienceList entries={otherProjects} />
        <h3 className="mt-12 mb-6">Pendidikan</h3>
        <EducationList entries={education} />
      </Section>
      <Section id="kontak" title="Kontak">
        <div className="grid gap-8 md:grid-cols-[14rem_1fr] md:gap-12">
          <ContactLinks links={contactLinks} />
          <div className="max-w-xl">
            <ContactForm />
          </div>
        </div>
      </Section>
    </main>
  );
}
