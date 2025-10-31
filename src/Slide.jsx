import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger"

function Slide({smallT , bigT , para , img}){
    gsap.registerPlugin(ScrollTrigger)
    useGSAP(() => {
        // gsap.to('.slideText' , {
        //     opacity: 1,
        //     y: 0,
        //     scrollTrigger:{
        //         trigger: '.slide' ,
        //         start: 'top top' ,
        //         end: 'bottom top' ,
        //         horizontal: true ,
        //         markers: true ,
        //         scrub: 1,
        //     }
        // })
        gsap.to('.slide' , {
            x: '500vw',
            scrollTrigger:{
                trigger: '.slidesContainer' ,
                start: 'top top' ,
                end: 'bottom top' ,
                pin: true ,
                scrub: 1,
            }
        })
    })  
    return(
        <div className="w-screen h-screen flex justify-between items-center p-10 slide">
            <div className="h-4/12 slideText">
                <h4 className="text-red-700 text-3xl">{smallT}</h4>
                <h1 className="text-7xl font-bold mt-6 mb-6">{bigT}</h1>
                <p className="text-3xs font-bold  w-6/12 md:text-base">{para}</p>
            </div>
            <img src={img} alt="" />
        </div>
    )
}
export default Slide