import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { cx } from '../lib/cx'
import { ease } from '../lib/ease'
import { useContent } from '../lib/i18n'
import { Plus } from './icons'

/** The stack, grouped and expandable: one group open at a time. */
export function Capabilities() {
  const { capabilities } = useContent()
  const [open, setOpen] = useState(0)
  return (
    <ul className="min-w-0 border-t border-line">
      {capabilities.map((group, i) => {
        const isOpen = open === i
        return (
          <li key={group.title} className="border-b border-line">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="group flex w-full items-center gap-4 py-7 text-left sm:gap-6"
            >
              <span className="w-8 shrink-0 text-[14px] tabular-nums text-faint sm:w-10">0{i + 1}</span>
              <span className={cx('font-display min-w-0 flex-1 text-[28px] transition-colors sm:text-[44px]', isOpen ? 'text-fg' : 'text-fg/60 group-hover:text-fg')}>
                {group.title}
              </span>
              <span
                className={cx(
                  'grid size-10 shrink-0 place-items-center rounded-[12px] border border-line-strong transition-colors duration-300',
                  isOpen && 'border-fg bg-fg text-bg',
                )}
              >
                <Plus className={cx('size-4 transition-transform duration-500', isOpen && 'rotate-45')} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease }}
                  className="overflow-hidden"
                >
                  <ul className="flex max-w-2xl flex-wrap gap-2 pb-8 pl-4 sm:pl-16">
                    {group.items.map((item) => (
                      <li key={item} className="rounded-[10px] border border-line px-3 py-1.5 text-[13px] text-muted">
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}
