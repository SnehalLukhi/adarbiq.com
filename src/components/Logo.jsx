import logoLight from '../assets/ADARBIQ_3.svg'
import logoOnWhite from '../assets/ADARBIQ_3_onwhite.svg'

// Official Adarbiq logo, used as supplied. The source file has a lot of empty canvas around
// the artwork, so the image sits inside a clipping box matching the artwork's real bounds
// (x 200.7, y 631.1, 4964.9 x 1138.9 of a 5349 x 2402 canvas). Proportions are preserved.
// The wordmark in the file is white; onWhite swaps in a copy with only that wordmark in the
// site's dark navy (#17213A) for light backgrounds.
const Logo = ({ className = 'h-8', onWhite = false }) => (
  <span
    role="img"
    aria-label="Adarbiq"
    className={`relative block shrink-0 overflow-hidden ${className}`}
    style={{ aspectRatio: '4964.9 / 1138.9' }}
  >
    <img
      src={onWhite ? logoOnWhite : logoLight}
      alt=""
      aria-hidden="true"
      draggable="false"
      className="absolute max-w-none select-none"
      style={{ width: '107.74%', left: '-4.042%', top: '-55.41%', height: 'auto' }}
    />
  </span>
)

export default Logo
