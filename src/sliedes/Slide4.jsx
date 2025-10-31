import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


function Slide4({ smallT, bigT, para, img }) {
    gsap.registerPlugin(ScrollTrigger);
    useGSAP(() => {
      gsap.from('.slideText4 :is(h4 , h1 , p)' , {
        opacity: 0,
        y: 50,
        ease: 'power2.out',
        clipPath: 'inset(100% 0 0 0 )',
        stagger: 0.2,
        scrollTrigger:{
            trigger: '.slidesContainer',
            start: "top+=270% top",
        }
      })  
      gsap.from('.slideimg4' , {
        opacity: 0,
        y: 50,
        ease: 'power2.out',
        scrollTrigger:{
            trigger: '.slidesContainer',
            start: "top+=290% top",
            end: "top+=300% top",
            scrub:1,
        }
      })
    })
  return (
    <div className="w-screen h-screen flex justify-between items-center p-10 slide4">
      <div className="h-4/12 slideText4">
        <h4 className="text-red-700 text-3xl">{smallT}</h4>
        <h1 className="text-7xl font-bold mt-6 mb-6">{bigT}</h1>
        <p className="text-3xs font-bold w-6/12 md:text-base">{para}</p>
      </div>
      <div className="w-3/12 slideimg4">
        <img src={img} alt="" className="w-full h-full object-cover" />
      </div>
    </div>
  );
}
export default Slide4   