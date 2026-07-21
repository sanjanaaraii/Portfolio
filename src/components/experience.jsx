const EXPERIENCE = [
  {
    stamp: "MAY 2026 — JUL 2026",
    role: "Industrial Trainee",
    org: "BSES Yamuna",
    points: [
      "Developing and modifying user interface components using React.js.",
      "Working with forms, state management, and API integration in web applications.",
    ],
  },
  {
    stamp: "AUG 2025 — DEC 2025",
    role: "Software Developer Intern",
    org: "SDC",
    points: [
      {
        text: "Built and deployed a full-stack Auditorium Booking System using React.js, Node.js, Express, and MongoDB, enabling seamless auditorium reservations and admin management — ",
        link: { label: "view it live", href: "https://dev-audibooking.sdcmuj.com/" },
      },
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="ml-[230px] bg-[#ffeaf3]">
      <div className="mx-auto max-w-[1120px] px-20 py-24">

        <p
          className="mb-5 font-['Space_Mono'] text-[12px] uppercase tracking-[0.28em] text-[#0a9292]"
        >
          04 — EXPERIENCE
        </p>

        <h2
          className="mb-4 font-['Cormorant_Garamond'] text-[49px] italic font-[600] leading-[0.95] tracking-[-0.02em] text-[#7c1655]"
        >
          Where I've worked
        </h2>

        <div className="relative pl-[1.6rem]">
          <div className="absolute left-[4px] top-[4px] bottom-[4px] w-[2px] bg-[linear-gradient(to_bottom,#ff2fa6,#0e8f86)]" />

          {EXPERIENCE.map((job, i) => (
            <div
              key={job.role}
              className={`relative ${i === EXPERIENCE.length - 1 ? "pb-0" : "pb-[2.2rem]"}`}
            >
              <span className="absolute left-[-1.6rem] top-[6px] h-[10px] w-[10px] rounded-full bg-[#b8790f] shadow-[0_0_0_4px_#ffeaf3,0_0_12px_rgba(184,121,15,0.5)]" />

              <p className="mb-[0.35rem] font-['Space_Mono'] text-[12px] tracking-[0.04em] text-[#b8790f]">
                {job.stamp}
              </p>

              <h3 className="mb-[0.1rem] font-semibold font-['Cormorant_Garamond'] text-[1.4rem] italic font-normal text-[#cb1b77]">
                {job.role}
              </h3>

              <p className="mb-[0.7rem]  font-['Space_Mono'] text-[13px] text-[#7a4468]">
                {job.org}
              </p>

              <ul className="list-disc pl-[1.1rem] font-['Jost'] text-[0.95rem] leading-[1.75] text-[#32142f]">
                {job.points.map((point, idx) =>
                  typeof point === "string" ? (
                    <li key={idx} className="mb-[0.4rem]">{point}</li>
                  ) : (
                    <li key={idx} className="mb-[0.4rem]">
                      {point.text}
                      <a
                        href={point.link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="border-b border-[rgba(14,143,134,0.4)] text-[#0e8f86]"
                      >
                        {point.link.label}
                      </a>
                      .
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Experience;