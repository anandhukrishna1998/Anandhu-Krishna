import { motion, useMotionValue, useSpring } from 'motion/react'
import { useRef, useState } from 'react'
import { Link } from 'react-router'

import type { Project } from '../../data/site'
import { cx } from '../lib/cx'
import { ease } from '../lib/ease'
import { Parallax } from './motion'

export function WorkCard({ project, index = 0 }: { project: Project; index?: number }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [hover, setHover] = useState(false)
  const x = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 })
  const y = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 })

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, delay: (index % 2) * 0.1, ease }}
      className={cx(project.size === 'large' ? 'md:col-span-2' : 'md:col-span-1')}
    >
      <Link
        ref={ref}
        to={`/work/${project.slug}`}
        className="group relative block"
        onMouseEnter={(e) => {
          // Put the label under the cursor straight away, rather than at the card’s corner.
          const rect = ref.current?.getBoundingClientRect()
          if (rect) {
            x.set(e.clientX - rect.left)
            y.set(e.clientY - rect.top)
          }
          setHover(true)
        }}
        onMouseLeave={() => setHover(false)}
        onMouseMove={(e) => {
          const rect = ref.current?.getBoundingClientRect()
          if (!rect) return
          x.set(e.clientX - rect.left)
          y.set(e.clientY - rect.top)
        }}
      >
        <div
          className={cx('relative overflow-hidden rounded-image', project.size === 'large' ? 'aspect-[16/10]' : 'aspect-[4/5] md:aspect-[4/4.6]')}
          style={{ background: project.tint }}
        >
          <div className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
            <Parallax src={project.cover} alt="" className="size-full" strength={6} />
          </div>
          <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-bg/85 px-3 py-1.5 text-[11.5px] font-medium text-fg backdrop-blur-sm">
            <span className="round size-1.5 rounded-full bg-accent" />
            {project.context}
          </span>
          <motion.span
            aria-hidden
            style={{ x, y }}
            className={cx(
              'pointer-events-none absolute left-0 top-0 hidden -translate-x-1/2 -translate-y-1/2 items-center rounded-[14px] bg-fg px-4 py-2.5 text-[13px] font-medium text-bg transition-[opacity,scale] duration-300 md:flex',
              hover ? 'scale-100 opacity-100' : 'scale-75 opacity-0',
            )}
          >
            View project
          </motion.span>
        </div>
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-display text-[28px] sm:text-[32px]">{project.title}</h3>
          <p className="text-[13.5px] text-muted">
            {project.category}
            <span className="ml-3 tabular-nums text-faint">{project.years}</span>
          </p>
        </div>
      </Link>
    </motion.div>
  )
}
