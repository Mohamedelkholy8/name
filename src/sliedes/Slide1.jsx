import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


function Slide1({ smallT, bigT, para, img }) {
    gsap.registerPlugin(ScrollTrigger);
    useGSAP(() => {
      gsap.from('.slideText1 :is(h4 , h1 , p)' , {
        opacity: 0,
        y: 50,
        ease: 'power2.out',
        clipPath: 'inset(100% 0 0 0 )',
        stagger: 0.2,
        scrollTrigger:{
            trigger: '.slide1',
            start: 'top-=30% top',

            
        }
      })  
    })
  return (
    <div className="w-screen h-screen flex justify-between items-center p-10 slide1">
      <div className="h-4/12 slideText1">
        <h4 className="text-red-700 text-3xl">{smallT}</h4>
        <h1 className="text-9xl font-bold mt-6 mb-6">{bigT}</h1>
        <p className="text-3xs font-bold w-6/12 md:text-base">{para}</p>
      </div>
      <img src={img} alt="" />
    </div>
  );
}
export default Slide1