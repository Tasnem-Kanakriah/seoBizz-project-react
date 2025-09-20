import HeroImage from '../../../public/hero-img.png'
import './HeroSection.css'

import { useEffect, useRef } from "react";
import Typed from "typed.js";

const HeroSection = () => {

    const typing = useRef(null);
    const typedInstance = useRef(null);

    useEffect(() => {

        typedInstance.current = new Typed(typing.current, {
            strings: ["HAPPY TO SEE YOU", "BEST SEO AGENCY", "ALWAYS ON TOP", "A GREAT TEAM"],
            typeSpeed: 80,
            loop: true,
        });
    }, []);

    return (
        <>
            <header id="home">
                <div id="header" className="container">
                    <div>
                        <h1>WE ARE</h1>
                        <h1 className="test">
                            <span className="typing" ref={typing}></span>
                        </h1>
                    </div>
                    <img src={HeroImage} alt="" />
                </div>
            </header>
        </>
    )
}

export default HeroSection;
