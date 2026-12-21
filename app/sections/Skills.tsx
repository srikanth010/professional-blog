const skillGroups = [
  {
    title: "AEM",
    items: [
      "AEM as a Cloud Service and 6.x",
      "OSGi / Felix services and config",
      "Sling Models and HTL",
      "Multi Site Manager and Live Copy",
      "Dispatcher caching",
    ],
  },
  {
    title: "Front end",
    items: [
      "React and the AEM SPA Editor",
      "TypeScript",
      "Next.js",
      "GraphQL",
      "Tailwind CSS",
    ],
  },
  {
    title: "Build and delivery",
    items: [
      "Java and Maven",
      "Cloud Manager pipelines",
      "Jenkins",
      "Docker",
      "Git",
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="section scroll-mt-20 pb-24">
      <h2 className="mb-8 border-t border-card-border pt-10 font-serif text-3xl sm:text-4xl">
        What I work with
      </h2>

      <div className="grid gap-8 sm:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3 className="font-semibold">{group.title}</h3>
            <ul className="mt-3 space-y-1.5 text-muted">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-10 max-w-2xl text-muted">
        <span className="text-foreground">Learning now:</span> LLM tooling and
        MCP. The chat at the top of this page is one result.
      </p>
    </section>
  );
}
