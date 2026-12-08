'use client'

// Blur Fade, from Magic UI (https://magicui.design/docs/components/blur-fade), MIT.
// Ported to plain JSX and tuned for this site: reveals ONCE (the viewport observer
// disconnects after the first intersection) and renders its final state straight
// away when the visitor prefers reduced motion.
import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'

export default function BlurFade({
  as: Tag = 'div',
  children,
  className,
  style,
  duration = 0.6,
  delay = 0,
  offset = 14,
  direction = 'up', // "up" rises into place, "down" drops into place
  blur = '8px',
  inView = true,
  inViewMargin = '-60px',
  ...props
}) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const seen = useInView(ref, { once: true, margin: inViewMargin })
  const visible = !inView || seen

  if (reduceMotion) {
    return (
      <Tag ref={ref} className={className} style={style} {...props}>
        {children}
      </Tag>
    )
  }

  const axis = direction === 'left' || direction === 'right' ? 'x' : 'y'
  const from = direction === 'right' || direction === 'down' ? -offset : offset
  const variants = {
    hidden: { [axis]: from, opacity: 0, filter: `blur(${blur})` },
    visible: { [axis]: 0, opacity: 1, filter: 'blur(0px)' },
  }

  const MotionTag = motion[Tag] || motion.div

  return (
    <MotionTag
      ref={ref}
      initial="hidden"
      animate={visible ? 'visible' : 'hidden'}
      variants={variants}
      transition={{ delay, duration, ease: 'easeOut' }}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </MotionTag>
  )
}
