import lbrash from "./assets/lbransh.png"
import smallCloud from "./assets/smallCloud.png"
import bigCloud from "./assets/bigCloud.png"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react";
import gsap from "gsap"
import Slides from "./Slides"
import Final from "./Final";
function Hero() {
    gsap.registerPlugin(ScrollTrigger)

    useGSAP(() => {
        gsap.set(".sCloud", {
            y: 'random(0 , -400)',
            scale: 'random(0.05 , 0.4)',
            opacity: 0.8
        })

        let windowWidth = window.innerWidth
        gsap.fromTo('.sCloud', 
  { x: `random(${-windowWidth / 2}, ${windowWidth / 2})` }, 
  { 
    x: `random(${-windowWidth / 2}, ${windowWidth / 2})`,
    duration: 50,
    ease: 'none',
    repeat: -1,
    yoyo: true,
    stagger: 0.5
  }
)
        let tl = gsap.timeline({defaults: { ease:'power2.out'  , duration: 1}})
        tl.from('.hero' , {
            clipPath: 'inset(20% 30% 20% 30%)',
            delay: 1,
            
        })
        tl.from('.hero :is(h3 , h1 , p)' , {
            y: 30,
            opacity: 0,
            clipPath: 'inset(100% 0 0 0 )',
            stagger: 0.3,
        } , '<20%')
        
        gsap.to('.hero :is(h3 , h1 , p)', {
  opacity: 0,
  y: 50,
  ease: 'none',
  immediateRender: false,
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: 1,
    onEnter: () => gsap.set('.hero :is(h3 , h1 , p)', { clearProps: "transform" }), // ✅ clears timeline transform so scroll starts from exact visible state
  }
})

        

        gsap.to('.bigCloud' , {
            scale: 1.3 ,
            y:-30 ,
            scrollTrigger:{
                trigger: '.hero' ,
                start: 'top top' ,
                end: 'bottom top' ,
                scrub: 1,
            }
        })
        gsap.to('.lbranch' , {
            y: -100 ,
            scrollTrigger:{
                trigger: '.hero' ,
                start: 'top top' ,
                end: 'bottom top' ,
                scrub: 1,
            }
        })
        gsap.to('.rbranch' , {
            y: 120 ,
            scrollTrigger:{
                trigger: '.hero' ,
                start: 'top top' ,
                end: 'bottom top' ,
                scrub: 1,
            }
        })

    })


    return (
        <div className="overflow-x-hidden">
        <div className="hero h-screen flex flex-col justify-center items-center bg-gradient-to-b from-blue-500 to-blue-50 overflow-hidden relative">
            <div className="w-8/12 text-center z-10 flex flex-col items-center">
                <h3 className="text-2xl font-bold md:text-4xl">The <span className="text-blue-50 font-bold">Clouds</span> Forgot Her</h3>
                <h1 className="text-5xl font-bold text-blue-50 md:text-7xl">Name</h1>
                <p className="text-xs font-bold md:w-8/12 w-10/12 md:text-base">The clouds gothered , heavy and dark , full of her tears  , yet the sky remained dry , static in its silence , The earth below, parched and yearning looked up in anticipation</p>
                
            </div>
                {/* brancehs */}
                <img src={lbrash} 
                className="md:w-4/12 w-6/12 absolute -left-12 bottom-2 z-10 lbranch" alt="" />
                <img src={lbrash} 
                className="md:w-4/12 w-8/12 absolute -right-12 top-2 rotate-180 z-10 rbranch" alt="" />
                {/* clouds */}
                <img src={smallCloud} alt="" 
                className="w-6/12 absolute sCloud z-0"/>
                <img src={smallCloud} alt="" 
                className="w-6/12 absolute sCloud z-0"/>
                <img src={smallCloud} alt="" 
                className="w-6/12 absolute sCloud z-0"/>
                {/* big cloud */}
                <img src={bigCloud} alt="" 
                className="w-6/12 absolute bigCloud -bottom-2 md:w-6/12 w-8/12 z-0"/>
        </div>
        <Slides/>
        <Final/>
        </div>
    )
}
export default Hero
