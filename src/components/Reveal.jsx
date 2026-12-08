import BlurFade from './ui/BlurFade.jsx'

// Shared reveal-once helper: opacity 0 / translateY(14px) / blur(8px) -> normal over
// 600ms ease-out, then the observer is released (see BlurFade). `delay` is in ms so
// siblings can be staggered by 80ms each: <Reveal delay={i * 80}>.
export default function Reveal({ as = 'div', className = '', delay = 0, style, children, ...rest }) {
  return (
    <BlurFade as={as} className={className} style={style} delay={delay / 1000} {...rest}>
      {children}
    </BlurFade>
  )
}
