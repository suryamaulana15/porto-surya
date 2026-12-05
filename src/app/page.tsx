import { Section } from "@/components/section";
import { getMediaBaseUrl } from "@/config/env";
import { ExperienceList } from "@/modules/experience/components/experience-list";
import { experience } from "@/modules/experience/experience.data";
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
      <Section id="showcase" title="Showcase">
        <ShowcaseList entries={showcase} mediaBaseUrl={getMediaBaseUrl()} />
      </Section>
      <Section id="pengalaman" title="Pengalaman">
        <ExperienceList entries={experience} />
      </Section>
      <Section id="stack" title="Stack">
        <StackGroups groups={stackGroups} />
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
