import { motion, useMotionValue, useSpring } from 'motion/react'
import { useRef, useState } from 'react'
import { Link } from 'react-router'

import { imageRatios } from '../../data/shared'
import type { Project } from '../../data/types'
import { cx } from '../lib/cx'
import { ease } from '../lib/ease'
import { useContent } from '../lib/i18n'
import { AutoImage } from './AutoImage'

export function WorkCard({ project, index = 0 }: { project: Project; index?: number }) {
  const { copy } = useContent()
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
      className={project.size === 'large' ? 'md:col-span-2 2xl:col-span-1' : 'md:col-span-1'}
    >
      <Link
        ref={ref}
        to={`/work/${project.slug}`}
        className="group relative block"
        onMouseEnter={(e) => {
          // Jump the label under the cursor, rather than springing in from the
          // card’s corner on first hover; the spring then follows the pointer.
          const rect = ref.current?.getBoundingClientRect()
          if (rect) {
            x.jump(e.clientX - rect.left)
            y.jump(e.clientY - rect.top)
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
        <div className="relative overflow-hidden rounded-image" style={{ background: project.tint }}>
          <AutoImage src={project.cover} alt="" ratio={imageRatios.cover} />
          <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-bg/85 px-3 py-1.5 text-[11.5px] font-medium text-fg backdrop-blur-sm">
            <span className="round size-1.5 rounded-full bg-accent" />
            {project.context}
          </span>
          <motion.span
            aria-hidden
            style={{ x, y }}
            className={cx(
              'pointer-events-none absolute left-0 top-0 z-10 hidden -translate-x-1/2 -translate-y-1/2 items-center rounded-[14px] bg-fg px-4 py-2.5 text-[13px] font-medium text-bg transition-[opacity,scale] duration-300 md:flex',
              hover ? 'scale-100 opacity-100' : 'scale-75 opacity-0',
            )}
          >
            {copy.home.viewProject}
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
