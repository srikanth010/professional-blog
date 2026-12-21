const facts = [
  { label: "Now", value: "Sr. AEM Tech Lead, Wyndham Hotels & Resorts" },
  { label: "Focus", value: "AEMaaCS migrations, MSM and Live Copy, Dispatcher" },
  { label: "Also", value: "React, Next.js, GraphQL" },
  { label: "Started at", value: "SkillVoice" },
];

export function About() {
  return (
    <section id="about" className="section scroll-mt-20 pb-24">
      <h2 className="mb-8 border-t border-card-border pt-10 font-serif text-3xl sm:text-4xl">
        About
      </h2>

      <div className="grid gap-10 md:grid-cols-[1.6fr_1fr] md:gap-14">
        <div className="max-w-prose space-y-5 text-lg leading-relaxed text-muted">
          <p>
            I&apos;m an AEM tech lead at{" "}
            <span className="text-foreground">Wyndham Hotels &amp; Resorts</span>.
            My first AEM job was at SkillVoice. Since then I&apos;ve worked on
            cisco.com as a contractor, done agency work at MAARK, and built
            banking sites at East West Bank before joining Wyndham in 2022.
          </p>
          <p>
            Most of my work now is AEM as a Cloud Service: MSM and Live Copy
            across 50+ locales, Dispatcher caching, OSGi services, and moving
            teams off older AEM versions without making life harder for editors
            or engineers.
          </p>
          <p>
            I like releases nobody notices, because nothing broke. Outside
            AEM I build small tools with React, Next.js and GraphQL, and lately
            I&apos;ve been trying LLMs and MCP on side projects, including the
            chat at the top of this page.
          </p>
        </div>

        <dl className="self-start rounded-lg border border-card-border bg-card px-5">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="border-b border-card-border py-4 last:border-b-0"
            >
              <dt className="font-mono text-xs text-muted">{fact.label}</dt>
              <dd className="mt-1">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
