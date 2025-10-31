import final1 from "./assets/finalimg1.jpg";
import final2 from "./assets/finalimg2.jpg";
import final3 from "./assets/finalimg3.jpg";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
function Final() {

    
    gsap.registerPlugin(ScrollTrigger);

useGSAP(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".finalContainer",
      start: "top top",
      end: "+=100%", 
      scrub: 1,
      pin: true,
    },
  });

  // Frame 2 appears
  tl.to(".frame3", { clipPath: "inset(0 0 100% 0)", ease: "none" });

  // Frame 3 appears next
  tl.to(".frame2", { clipPath: "inset(0 0 100% 0)", ease: "none" });
});

    return (
        <div className="relative">
    <div className="h-screen finalContainer w-screen overflow-hidden relative">
      {/* Frame 1 */}
      <div className="frame1 absolute inset-0 h-screen w-screen">
        <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-6xl font-bold">
          Fight
        </h2>
        <img
          src={final1}
          alt="Fight"
          className="w-auto h-screen lg:w-screen lg:h-auto object-cover"
        />
      </div>

      {/* Frame 2 */}
      <div className="frame2 absolute inset-0 h-screen w-screen">
        <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-6xl font-bold">
          Run
        </h2>
        <img
          src={final2}
          alt="Run"
          className="w-auto h-screen lg:w-screen lg:h-auto object-cover"
        />
      </div>

      {/* Frame 3 */}
      <div className="frame3 absolute inset-0 h-screen w-screen">
        <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-6xl font-bold">
          Hide
        </h2>
        <img
          src={final3}
          alt="Hide"
          className="w-auto h-screen lg:w-screen lg:h-auto object-cover"
        />
      </div>
    </div>
    </div>
  );
}

export default Final;
