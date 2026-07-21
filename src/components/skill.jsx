const SKILLS = [
  { title: "Languages", items: ["C++", "JavaScript", "Python", "SQL"] },
  { title: "Frontend", items: ["React.js", "HTML5", "CSS3", "Responsive Design"] },
  { title: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
  { title: "Databases", items: ["MongoDB", "SQL"] },
  { title: "Cloud & Tools", items: ["AWS CloudWatch", "SNS", "Git", "GitHub"] },
  { title: "Data Analytics", items: ["Power BI"] },
];

function Skills() {
  return (
    <section id="skills" className="ml-[230px] bg-[#ffeaf3]">
      <div className="mx-auto max-w-[1120px] px-20 py-24">

        
        <p
          className="mb-5 font-['Space_Mono'] text-[12px] uppercase tracking-[0.28em] text-[#0a9292]"
        >
          02 — SKILLS
        </p>

    
        <h2
          className="mb-4 font-['Cormorant_Garamond'] text-[49px] italic font-[600] leading-[0.95] tracking-[-0.02em] text-[#7c1655]"
        >
          The stack
        </h2>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-[1.1rem]">
          {SKILLS.map((skill) => (
            <div
              key={skill.title}
              className="border border-[#ddb1c6] bg-[#ffd0e6] px-[1.3rem] py-[1.3rem]"
            >
              <h3
                className="mb-[0.9rem] font-['Space_Mono'] font-semibold text-[13px] uppercase tracking-[0.05em] text-[#3a1030]"
              >
                {skill.title}
              </h3>

              <div className="flex flex-wrap gap-[0.4rem]">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-[3px] font-['Jost'] border border-[rgba(255,47,166,0.4)] bg-[rgba(255,47,166,0.14)] px-[0.65rem] py-[0.28rem] font-['Manrope'] text-[13px] text-[#c81a78]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;