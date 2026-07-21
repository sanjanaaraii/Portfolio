import PalmTree from "../assets/svg/tree";
import Bust from "../assets/svg/bust";
import Checkerboard from "./checkboard";
function Hero() {
  return (
    <section className="relative ml-[230px] min-h-screen overflow-hidden bg-[linear-gradient(180deg,#ffcdec_0%,#ffb0e0_35%,#ffd7ee_60%,#fff6fb_100%)]">

        <div className="absolute bottom-[12%] left-[1%] w-56">
            <PalmTree />
        </div>


        <div className="absolute bottom-[12%] right-[1%] w-56 scale-x-[-1]">
            <PalmTree />
        </div>

  
        <div className="relative z-10 flex min-h-screen flex-col items-center justify-center text-center px-6 -translate-y-20">

            <p className="pixel font-bold text-[10px] md:text-[14px] tracking-wider text-[#3a1030]">
             FULL-STACK PORTFOLIO
            </p>

            <div className="w-[220px] md:w-[260px] my-4">
            <Bust />
            </div>

            <h1 className="font-['Cormorant_Garamond'] italic font-[500] text-[#3a1f45] text-5xl md:text-7xl lg:text-8xl">
            Sanjana Rai
            </h1>

            <p className="mt-5 font-sans text-[#4a2b57] text-base md:text-lg">
            B.Tech CSE, Manipal University Jaipur — Class of 2027
            </p>
            
            <p className="mt-1 font-['Space_Mono'] text-[1rem] tracking-[0.08em] text-[#7a3f74]">react · node · mongodb · always shipping something</p>
        </div>

        <Checkerboard/>

    </section>
  );
}

export default Hero;