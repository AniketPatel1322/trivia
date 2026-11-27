import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const triviaCards = [
  {
    question: "What kind of projects do you actually take on?",
    answer:
      "Pretty much anything digital. Whether you need a high-converting portfolio or brand website, a custom web app, a micro-SaaS product, or an automated workflow to connect your favorite tools, I’ve got you covered. If it runs on code and needs a creative touch, let’s talk.",
    image: "/Clients/Cl-1.jpg",
    video: "/Clients/cl-1.mp4",
  },
  {
    question: "What does working together look like?",
    answer:
      "We’ll start by understanding your goals, then shape a clear plan and build the right solution together.",
    image: "/Clients/Cl-2.jpg",
    video: "/Clients/cl-2.mp4",
  },
  {
    question: "Can you help bring an early idea to life?",
    answer:
      "Absolutely. I can help turn an early idea into a polished digital experience, from the first concept through launch.",
    image: "/Clients/cl-3.jpg",
    video: "/Clients/cl-3.mp4",
  },
];

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function About() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const track = trackRef.current;
      const container = containerRef.current;

      const getScrollDistance = () =>
        Math.max(0, track.scrollWidth - container.clientWidth);

      const horizontalTween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: 1,
          end: () => `+=${getScrollDistance()}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      const cards = gsap.utils.toArray(".pill-card");

      cards.forEach((card) => {
        const pill = card.querySelector(".pill");

        gsap.to(pill, {
          xPercent: 100,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            containerAnimation: horizontalTween,
            start: "left 75%", // Starts when the card's left edge reaches 75% of the screen
            end: "left 25%",   // Finishes when the card's left edge reaches 25% (a 50vw window)
            scrub: true,
          },
        });
      });
      });
      return () => media.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative h-screen scroll-mt-24 overflow-x-hidden"
    >
      <div
        ref={trackRef}
        className="about-track flex h-full w-[600vh] items-center justify-center md:justify-around bg-[#120f17] p-[clamp(1.5rem,5vw,5rem)] text-[clamp(2rem,8vw,7rem)] font-semibold text-[#f4f1ea] will-change-transform"
      >
        <div className="shrink-0 flex justify-center">
          <h1>
            what about trivia ?
          </h1>
        </div>

        {triviaCards.map(({ question, answer, image, video }) => (
          <div
            key={question}
            className="overflow-hidden flex flex-col justify-around items-center relative isolate pill-card h-full w-[50vw] p-10 shrink-0 rounded-4xl"
          >
            <img
              className="inset-0 absolute z-0 h-full w-full object-cover"
              src={image}
              alt=""
            />
            <div className="about-video-window relative z-10 h-[40%] w-full rounded-full overflow-hidden">
              <video
                className="pill block h-full w-1/2 rounded-full object-cover"
                src={video}
                autoPlay
                muted
                loop
                playsInline
                aria-hidden="true"
              />
            </div>
            <div className="z-10">
              <h2 className="md:text-5xl text-md text-black rounded-2xl bg-white/55 border border-white/80 backdrop-blur-md p-2 shadow-[inset_0_1px_0px_rgba(255,255,255,0.75),0_0_9px_rgba(0,0,0,0.2),0_3px_8px_rgba(0,0,0,0.15)]">
                {question}
              </h2>
            </div>
            <p className="relative z-10 md:text-xl text-black text-sm rounded-2xl bg-white/55 border border-white/80 backdrop-blur-md p-3 shadow-[inset_0_1px_0px_rgba(255,255,255,0.75),0_0_9px_rgba(0,0,0,0.2),0_3px_8px_rgba(0,0,0,0.15)]">
              {answer}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}
