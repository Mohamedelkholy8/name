import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Slide1 from "./sliedes/Slide1";
import Slide2 from "./sliedes/Slide2";
import Slide3 from "./sliedes/Slide3";
import Slide4 from "./sliedes/Slide4";
import Slide5 from "./sliedes/Slide5";
import img1 from "./assets/slideimg.jpg";
import img2 from "./assets/slideimg2.jpg";
import img3 from "./assets/slideimg3.jpg";
import img4 from "./assets/slideimg4.jpg";
gsap.registerPlugin(ScrollTrigger);

function Slide({ smallT, bigT, para, img }) {
  return (
    <div className="w-screen h-screen flex justify-between items-center p-10 slide">
      <div className="h-4/12 slideText">
        <h4 className="text-red-700 text-3xl">{smallT}</h4>
        <h1 className="text-7xl font-bold mt-6 mb-6">{bigT}</h1>
        <p className="text-3xs font-bold w-6/12 md:text-base">{para}</p>
      </div>
      <img src={img} alt="" />
    </div>
  );
}

function Slides() {
  useGSAP(() => {
    gsap.to(".slidesContainer", {
      x: "-400vw", // move left for 5 slides
      ease: "none",
      scrollTrigger: {
        trigger: ".slidesContainer",
        start: "top top",
        end: "+=400%",
        scrub: true,
        pin: true,
      },
    });
    
    })

  return (
    <div className="h-screen w-[500vw] bg-blue-50 flex flex-nowrap slidesContainer overflow-hidden">
      <Slide1 smallT="A Book by" bigT="alice white" para="" img="" />
      <Slide2 smallT="Chapter 1" bigT="The Whispering Sky" para="" img={img1}/>
      <Slide3 smallT="Chapter 2" bigT="Echoes in the Breeze" para="" img={img2}/>
      <Slide4 smallT="Chapter 3" bigT="The Rain Remembers" para="" img={img3}/>
      <Slide5 smallT="Chapter 4" bigT="Reflections in Puddles" para="" img={img4}/>
    </div>
  );
}

export default Slides;
