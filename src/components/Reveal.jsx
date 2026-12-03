import { m } from 'framer-motion'

export default function Reveal({
  children,
  as: Component = m.div,
  delay = 0,
  y = 28,
  // fade={false} for the top of a page: it is visible in the ready-made HTML
  // straight away (good for visitors and Google) and only slides into place.
  fade = true,
  className = '',
  ...rest
}) {
  return (
    <Component
      initial={fade ? { opacity: 0, y } : { y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  )
}
