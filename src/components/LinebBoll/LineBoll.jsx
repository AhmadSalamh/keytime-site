import { useEffect, useRef, useState } from "react";
import './LineBoll.scss'

const LineBoll = () => {


    const [ballPosition, setBallPosition] = useState({ x: 0, y: 0 });
    const svgRef = useRef();

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY;
            const svgRect = svgRef.current.getBoundingClientRect();
            const svgTop = svgRect.top + window.scrollY;
            const svggHeight = svgRect.height;
            const pathLength = svgRef.current.getTotalLength();

            // Offset to start moving the ball
            const startMove = 110;

            const scrollPercentage =
                (scrollPosition - svgTop + startMove) / svggHeight;
            const drawLength = scrollPercentage * pathLength;
            const point = svgRef.current.getPointAtLength(drawLength);
            const offsetX = 1366.5;
            const offsetY = 380;
            setBallPosition({ x: point.x - offsetX, y: point.y - offsetY });
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);


    return (

        <section
            className="line-boll"
        >
            <svg
                style={{ overflow: "visible" }}
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                viewBox="0 0 770.33 4139.6">
                <defs>
                    <linearGradient
                        id="linear-gradient"
                        x1="369.36"
                        y1="55.69"
                        x2="369.36"
                        y2="4073.51"
                        gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="#00ebff" stopOpacity=".99" />
                        <stop offset=".98" stopColor="#00ebff" stopOpacity="1" />
                        <stop offset=".98" stopColor="#0bdbf6" stopOpacity="1" />
                        <stop offset=".98" stopColor="#24bbe3" stopOpacity="1" />
                        <stop offset=".99" stopColor="#37a2d4" stopOpacity="1" />
                        <stop offset=".99" stopColor="#4591ca" stopOpacity="1" />
                        <stop offset="1" stopColor="#4d86c4" stopOpacity="1" />
                        <stop offset="1" stopColor="#5083c2" />
                    </linearGradient>
                    <filter
                        id="Glow"
                        x="0"
                        y="0"
                        width="189"
                        height="259"
                        filterUnits="userSpaceOnUse">
                        <feGaussianBlur stdDeviation="23.5" result="blur" />
                        <feFlood floodColor="#75f7ff" />
                        <feComposite operator="in" in2="blur" />
                    </filter>
                    <radialGradient
                        id="radial-gradient"
                        cx="0.5"
                        cy="0.5"
                        r="0.5"
                        gradientUnits="objectBoundingBox">
                        <stop offset="0" stopColor="#fff" />
                        <stop offset="0.542" stopColor="#fff" />
                        <stop offset="0.813" stopColor="#adffff" />
                        <stop offset="1" stopColor="#36fdfd" />
                    </radialGradient>
                </defs>
                <g className="cls-2" opacity={0.35}>
                    <g>
                        <path
                            ref={svgRef}
                            className="cls-1"
                            fill="none"
                            stroke="url(#linear-gradient)"
                            strokeMiterlimit={10}
                            strokeWidth="3.6px"
                            d="M514.65 55.69 L514.65 753.4 L609.98 877.8 L609.98 1455.43 L658.24 1528.7 L660.11 1960.95 L553.18 1960.95 L553.18 2608.96 L432.8 2608.96 L432.8 3058.02 L86.41 3058.02 L78.66 3194.35 L208.64 3279.95 L208.64 3742.8 L275.24 3837.91 L275.24 4071.71 L524.15 4071.71"
                        />

                        <path
                            className="cls-3"
                            fill="url(#linear-gradient-2)"
                            strokeWidth="0px"
                            d="M523.47,4085.24c7.47,0,13.53-6.06,13.53-13.53s-6.06-13.53-13.53-13.53-13.53,6.06-13.53,13.53,6.06,13.53,13.53,13.53Z"
                        />
                    </g>
                </g>
                <g
                    id="glowing-dot"
                    transform={`translate(${ballPosition.x},${ballPosition.y})`}>
                    <g transform="matrix(1, 0, 0, 1, 1272.5, 254.5)" filter="url(#Glow)">
                        <ellipse
                            id="Glow-2"
                            data-name="Glow"
                            cx="24"
                            cy="59"
                            rx="24"
                            ry="59"
                            transform="translate(70.5 67.5)"
                            fill="#fff"
                        />
                    </g>
                    <g
                        transform="matrix(1, 0, 0, 1, 1272.5, 254.5)"
                        filter="url(#Ellipse_13)">
                        <circle
                            id="Ellipse_13-2"
                            data-name="Ellipse 13"
                            cx="24"
                            cy="24"
                            r="24"
                            transform="translate(70.5 100.5)"
                            fill="url(#radial-gradient)"
                        />
                    </g>
                </g>
            </svg>
        </section>
    )
}

export default LineBoll