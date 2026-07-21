const PROJECTS = [
  {
    title: "safety-driver-platform.app",
    heading: "Safety Driver Assistance Platform",
    description:
      "A web app built with React and Supabase that lets someone request a verified driver when they're not in a state to drive themselves. Handles real-time booking, user profiles, and trip management, with Power BI dashboards layered on top to track usage trends and demand patterns.",
  },
  {
    title: "business-presence-analyzer.app",
    heading: "Local Business Digital Presence Analyzer",
    description:
      "An evaluation tool that looks at local business websites through the lens of usability, accessibility, content clarity, and user flow — turning \"does this site work?\" into something measurable.",
  },
];

function WindowChrome({ title, children }) {
  return (
    <div className="mb-[1.6rem] border border-[#ddb1c6] bg-[#ffd0e6]">
      <div className="flex items-center gap-[0.4rem] border-b border-[#ddb1c6] bg-[rgba(58,16,48,0.08)] px-[0.9rem] py-[0.6rem]">
        <span className="h-[9px] w-[9px] rounded-full bg-[#ff2fa6]" />
        <span className="h-[9px] w-[9px] rounded-full bg-[#b8790f]" />
        <span className="h-[9px] w-[9px] rounded-full bg-[#0e8f86]" />
        <span className="ml-[0.6rem] font-['Space_Mono'] text-[12px] text-[#7a4468]">
          {title}
        </span>
      </div>
      <div className="px-[1.5rem] py-[1.4rem]">{children}</div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="ml-[230px] bg-[#ffeaf3]">
      <div className="mx-auto max-w-[1000px] bg-[#ffdcec] px-20 py-16">

        <p
          className="mb-5 font-['Space_Mono'] text-[12px] uppercase tracking-[0.28em] text-[#0a9292]"
        >
          03 — PROJECTS
        </p>

        <h2
          className="mb-4 font-['Cormorant_Garamond'] text-[49px] italic font-[600] leading-[0.95] tracking-[-0.02em] text-[#7c1655]"
        >
          Things I've shipped
        </h2>

        {PROJECTS.map((project) => (
          <WindowChrome key={project.title} title={project.title}>
            <h3 className="mb-[0.6rem] font-['Cormorant_Garamond'] text-[1.4rem] italic font-semibold text-[#cb1b77]">
              {project.heading}
            </h3>
            <p className="font-['Jost'] text-[0.95rem] leading-[1.75] text-[#32142f]">
              {project.description}
            </p>
          </WindowChrome>
        ))}

      </div>
    </section>
  );
}

export default Projects;