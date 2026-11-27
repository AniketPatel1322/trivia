import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import { CustomWiggle } from "gsap/CustomWiggle";
import { Link } from "react-router-dom";
import GooeyNav from './GooeyNav';


gsap.registerPlugin(useGSAP, CustomEase, CustomWiggle);

const Nav = () => {

  const items = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div className="site-nav fixed top-0 left-0 w-full text-xl z-10 font-semibold overflow-hidden">
      <div className="gap-5.5 flex justify-center items-center py-2.5 px-5.5 z-1">
        
        <div className="nav-shell bg-linear-to-br from-white/20 to-white/5 border border-white/25 rounded-full shrink-0 p-3 backdrop-blur-2xl backdrop-saturate-150 flex gap-2.5">


        <div className="nav-brand flex gap-1.5 items-center ">
          <div className="h-6 w-6 rounded-full bg-black"></div>
          <h1>Trivia</h1>
        </div>

        <div className="nav-links flex gap-5.5">



          <GooeyNav
            items={items}
            LinkComponent={Link}
            linkDestinationProp="to"
            onItemClick={(_, item) => {
              const sectionId = item.href.split('#')[1];
              document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
            }}
            initialActiveIndex={0}
            theme="dark"
            size="md"
            frame
            particleCount={15}
            spread={56}
            animationTime={600}
            timeVariance={300}
            gooeyness={0.5}
            wobble={0.5}
            hoverEffect
          />
        </div>


      </div>
  </div>

    </div>
  );
};

export default Nav;
