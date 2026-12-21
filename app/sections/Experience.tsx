import Image from "next/image";

const experiences = [
  {
    company: "Wyndham Hotels & Resorts",
    logo: "/assets/wyndham.png",
    role: "Sr. AEM Tech Lead",
    period: "Apr 2022 – now",
    description:
      "Tech lead on Wyndham's AEM as a Cloud Service platform. I work on the MSM and Live Copy setup behind 50+ brand locales, look after the Cloud Manager pipelines, and tune Dispatcher caching.",
    tags: ["AEMaaCS", "MSM", "Cloud Manager", "OSGi", "Dispatcher"],
  },
  {
    company: "East West Bank",
    logo: "/assets/ewb.png",
    role: "Sr. Applications / AEM Developer",
    period: "Mar 2021 – Apr 2022",
    description:
      "Worked on the bank's sites on AEM 6.5: OSGi components, API integrations, and authoring workflows built with compliance in mind.",
    tags: ["AEM 6.5", "OSGi", "Java", "API integration"],
  },
  {
    company: "MAARK",
    logo: "/assets/maark.png",
    role: "AEM Developer",
    period: "Dec 2019 – Feb 2021",
    description:
      "Agency work. Built AEM components, Sling Models and workflow automation for several clients, usually on short timelines.",
    tags: ["AEM 6.4", "Sling", "HTL", "React SPA Editor"],
  },
  {
    company: "Cisco",
    logo: "/assets/cisco.png",
    role: "AEM Developer (contract)",
    period: "Dec 2018 – Dec 2019",
    description:
      "Contract role on cisco.com. Helped migrate sites, built templates, and worked on standardizing the shared component library.",
    tags: ["AEM", "Component library", "Migration"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="section scroll-mt-20 pb-24">
      <h2 className="mb-2 border-t border-card-border pt-10 font-serif text-3xl sm:text-4xl">
        Where I&apos;ve worked
      </h2>

      <ol>
        {experiences.map((exp) => (
          <li
            key={exp.company}
            className="grid gap-4 border-b border-card-border py-8 last:border-b-0 sm:grid-cols-[11rem_1fr] sm:gap-8"
          >
            <div className="flex items-center gap-4 sm:flex-col sm:items-start sm:gap-3">
              {/* Logos sit on off-white because several are dark marks that vanish on the dark page. */}
              <div className="h-16 w-32 shrink-0 rounded-md bg-[#f4f2ec] p-1.5">
                <Image
                  src={exp.logo}
                  alt={`${exp.company} logo`}
                  width={240}
                  height={104}
                  className="h-full w-full object-contain"
                />
              </div>
              <p className="font-mono text-sm text-muted">{exp.period}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold">
                {exp.role}
                <span className="font-normal text-muted"> · {exp.company}</span>
              </h3>
              <p className="mt-2 max-w-2xl leading-relaxed text-muted">
                {exp.description}
              </p>
              <p className="mt-3 font-mono text-xs text-muted">
                {exp.tags.join(" · ")}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
