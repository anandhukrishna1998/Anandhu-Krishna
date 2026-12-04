import { cx } from '../lib/cx'

/**
 * An image shown whole at the asset's own ratio. The frame is reserved before
 * the file loads, so a cover is never cropped and the page never shifts.
 * `ratio` is the file's exact width / height (see imageRatios in shared.ts).
 */
export function AutoImage({
  src,
  alt,
  ratio,
  className,
  eager = false,
}: {
  src: string
  alt: string
  ratio: number
  className?: string
  eager?: boolean
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      // A below-fold cover must not compete with the loading page's photograph
      // for the first bytes of the connection.
      fetchPriority={eager ? 'high' : 'low'}
      decoding="async"
      style={{ aspectRatio: ratio }}
      className={cx('block h-auto w-full object-contain', className)}
    />
  )
}
