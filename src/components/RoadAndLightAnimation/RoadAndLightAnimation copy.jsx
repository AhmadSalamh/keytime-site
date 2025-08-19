import { useEffect } from 'react'
import { motion, useAnimation } from 'framer-motion'
import './RoadAndLightAnimation.scss'

const RoadAndLightAnimation = () => {
  const pathAnimationControls = useAnimation()
  const lightAnimationControls = useAnimation()
  useEffect(() => {
    const animatePath = async () => {
      await pathAnimationControls.start({
        pathLength: 1,
        transition: { duration: 3, ease: 'linear' }
      })
    }

    const setLight = async () => {
      await lightAnimationControls.start({
        x: -24,
        y: -100
        // transition: { duration: 0, ease: 'linear', loop: Infinity }
      })
    }
    const animateLight0 = async () => {
      await lightAnimationControls.start({
        y: [-100, 46],
        transition: { duration: 1.5, ease: 'linear', loop: Infinity }
      })
    }
    const animateLight = async () => {
      await lightAnimationControls.start({
        x: [-24, 1490],
        transition: { duration: 3, ease: 'linear', loop: Infinity }
      })
    }

    const animateLight2 = async () => {
      await lightAnimationControls.start({
        y: [50, 715],
        transition: { duration: 3, ease: 'linear', loop: Infinity }
      })
    }

    const animateLight3 = async () => {
      await lightAnimationControls.start({
        x: [1480, -95],
        transition: { duration: 3, ease: 'linear', loop: Infinity }
      })
    }
    const animateLight4 = async () => {
      await lightAnimationControls.start({
        y: [705, 310],
        transition: { duration: 3, ease: 'linear', loop: Infinity }
      })
    }

    const runAnimations = async () => {
      await animatePath()
      await setLight()
      await animateLight0()
      await animateLight()
      await animateLight2()
      await animateLight3()
      await animateLight4()
    }

    runAnimations()

    const intervalId = setInterval(runAnimations, 17000)

    return () => clearInterval(intervalId)
  }, [pathAnimationControls, lightAnimationControls])

  return (
    <section className='roadAnimation' >
      <motion.svg xmlns="http://www.w3.org/2000/svg" width="1586.256" height="839.731" viewBox="0 0 1586.256 839.731" style={{ width: '100%', overflow: 'visible' }}>
        {/* SVG Road */}
        <motion.path
          id="roadPath"
          d="M-16234.639,986.418v169.995h1515.223V1825.15h-1584.256V1442.7"
          transform="translate(16304.672 -986.418)"
          fill="none"
          stroke="#135b61"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={pathAnimationControls}
        />

        {/* Motion SVG Light */}
        <motion.g initial={{ x: -22, y: -100 }} animate={lightAnimationControls}>
          <defs>
            <filter id="Glow" x="0" y="0" width="189" height="259" filterUnits="userSpaceOnUse">
              <feOffset dy="3" input="SourceAlpha" />
              <feGaussianBlur stdDeviation="23.5" result="blur" />
              <feFlood floodColor="#75f7ff" />
              <feComposite operator="in" in2="blur" />
            </filter>
            <radialGradient id="radial-gradient" cx="0.5" cy="0.5" r="0.5" gradientUnits="objectBoundingBox">
              <stop offset="0" stopColor="#fff" />
              <stop offset="0.542" stopColor="#fff" />
              <stop offset="0.813" stopColor="#adffff" />
              <stop offset="1" stopColor="#36fdfd" />
            </radialGradient>
            <filter id="Ellipse_13" x="45" y="75" width="99" height="99" filterUnits="userSpaceOnUse">
              <feOffset input="SourceAlpha" />
              <feGaussianBlur stdDeviation="8.5" result="blur-2" />
              <feFlood floodColor="#fff" />
              <feComposite operator="in" in2="blur-2" />
              <feComposite in="SourceGraphic" />
            </filter>
          </defs>
          <g id="glowing-dot">
            <g filter="url(#Glow)">
              <ellipse id="Glow-2" cx="24" cy="59" rx="24" ry="59" transform="translate(70.5 67.5)" fill="#fff" />
            </g>
            <g filter="url(#Ellipse_13)">
              <circle id="Ellipse_13-2" cx="24" cy="24" r="24" transform="translate(70.5 100.5)" fill="url(#radial-gradient)" />
            </g>
          </g>
        </motion.g>
      </motion.svg>
    </section>
  )
}

export default RoadAndLightAnimation
