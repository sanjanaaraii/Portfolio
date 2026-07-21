function About() {
  return (
    <section id="about" className="ml-[230px] bg-[#ffeaf3]">
      <div className="mx-auto max-w-[1120px] bg-[#ffdcec] px-20 py-21">

        
        <p
          className="mb-5 font-['Space_Mono'] text-[12px] uppercase tracking-[0.28em] text-[#0a9292]"
        >
          01 — ABOUT
        </p>

    
        <h2
          className="mb-2 font-['Cormorant_Garamond'] text-[49px] italic font-[600] leading-[0.95] tracking-[-0.02em] text-[#7c1655]"
        >
          What I'm building toward
        </h2>

      
        <div className="grid grid-cols-[1fr_390px] gap-28 items-start">

    
          <div
            className="space-y-12 font-['Manrope'] text-[19px] leading-[2.05] text-[#32142f]"
          >
            <p className="text-[16px] text-[#3a1030] font-['Jost']">
              I'm a third-year Computer Science student who likes taking a
              project from a blank repo to something people can actually click
              through. Most of my work sits in the full-stack lane — React on
              the front, Node and Express underneath, data living in MongoDB
              or SQL. <br></br>
              Outside of coursework, I keep circling back to two things:
              coding contests, where a problem either clicks or it doesn't
              and there's no pretending otherwise, and electric guitar,
              which asks for the opposite kind of patience.
            </p>

          </div>

      
          <div
            className="border border-[#ddb1c6] border-l-[5px] border-l-[#ff2fa6] bg-[#f5cbdd] px-[1.4rem] py-[1.3rem]"
          >
            <h3
              className="font-['Cormorant_Garamond'] text-[1.25rem] italic font-bold leading-[1.2] text-[#cb1b77]"
            >
              Bachelor of Technology, CSE
            </h3>

            <p
              className="mt-[0.8rem] font-['Space_Mono'] text-[12px] tracking-[0.02em] text-[#75506a]"
            >
              Manipal University Jaipur · Expected 2027
            </p>

            <p
              className="mt-[1rem] font-['Jost'] text-[0.9rem] leading-[1.8] text-[#65465c]"
            >
              Data Structures &amp; Algorithms · Operating Systems ·
              Relational Database Management Systems · Computer Networks
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;