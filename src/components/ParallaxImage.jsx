import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

export default function ParallaxImage({ className, ...imageProps }) {
  const imageRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? ['0%', '0%'] : ['-4%', '4%'])
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? ['1.08', '1.08'] : ['1.08', '1.14'],
  )

  return (
    <motion.img
      {...imageProps}
      className={className}
      ref={imageRef}
      style={{ y, scale }}
      draggable="false"
    />
  )
}
