import HalftoneReveal from "../Components/HalftoneReveal.jsx";
import LogoLoop from '../Components/LogoLoop.jsx';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss } from 'react-icons/si';

const Home = () => {


const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev", hoverColor: "#61dafb" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org", hoverColor: "#3178c6" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com", hoverColor: "#38bdf8" },
];


  return (
    <><div id="home" className='h-auto sm:mt-10 scroll-mt-24 overflow-hidden w-full flex justify-center items-end relative'>

      <div className='hero-art h-[70%] w-full px-10 pb-10 pt-15 flex'>
        <HalftoneReveal
          src="/temp/download.jpg"
          mode="mono"
          shape="dot"
          cellSize={5}
          angle={45}
          inkColor="#f4f1ea"
          paperColor="#120f17"
          revealRadius={150}
          wander={true} />
      </div>
      <div className='hero-copy absolute top-[10%] flex flex-col items-center justify-center'>
        <h1 className='text-[5vh] font-semibold capitalize text-gray-500 text-center'>Designing digital</h1>
        <h1 className='text-[7vh] capitalize text-gray-900 text-center mt-2 flex gap-2 justify-center items-center'>
          <span className='hero-headline-lead text-mauve-800 flex justify-center items-center'>
            experiences&nbsp;
            <span className="hero-headline-image top-0 bottom-0 right-10 overflow-hidden h-10 w-30 md:h-15 md:w-40 rounded-full bg-red-500">
              <img className="object-cover h-full w-full object-center"
                src="/temp/cat-2.jpg" alt="" />
            </span>
          </span>
          <span className='hero-headline-tail'>that actually feel human.</span></h1>
        <div className="relative inline-block group sm:mt-5 mt-2.5">
          <div className="absolute -inset-0.5 top-5 rounded-full bg-linear-to-r from-red-500 via-yellow-400 to-purple-600 opacity-75 blur-md transition duration-200 group-hover:opacity-100"></div>
          <a href="#contact" className="relative inline-block rounded-full bg-black px-6 py-2 font-semibold text-white transition hover:bg-gray-900">
            Let's Talk
          </a>
        </div>


      </div>
    </div>


    <div className="h-auto relative overflow-hidden pb-3">
      <LogoLoop
        logos={techLogos}
        speed={50}
        direction="left"
        logoHeight={48}
        gap={56}
        hoverSpeed={1}
        scaleOnHover
        ariaLabel="Technology partners" /></div>
    </>
  )
}

export default Home