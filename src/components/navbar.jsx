function Navbar() {
  return (
    <nav>
      <div className="text-[10px] fixed pixel text-white flex flex-col gap-6 px-[1.7rem] py-[2.2rem] bg-[#ff2fa6] h-screen w-[230px]">
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-white mr-2 shrink-0"></div>
          <p>Sanjana.Rai</p>
        </div>

        <ul className="flex flex-col gap-8 pt-6 text-[11.5px]">
            <li>Home</li>
            <li>About</li>
            <li>Skills</li>
            <li>Experience</li>
            <li>More</li>
            <li>Contact</li>
        </ul>
        <div className="mt-auto pt-8 border-t border-white/30">
        <p className="mb-6">You're visitor 1.</p> </div>
      
      </div>
    </nav>
  );
}

export default Navbar;