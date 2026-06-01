/**
 * The Gold Medallion — MakeHealthHuman's primary mark.
 * A molten-gold human figure embossed within a rounded, organic medallion.
 * Per the Brand Identity Guide: "Do not recolor the gold figure to any other
 * colour" — so the figure always renders in the amber/gold palette.
 *
 * `spin` applies the slow coin-like rotation we currently use across the brand.
 */
export default function GoldMedallion({ className = '', spin = true, title = 'MakeHealthHuman' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      role="img"
      aria-label={title}
      className={`${spin ? 'animate-medallion' : ''} ${className}`}
    >
      <title>{title}</title>
      <defs>
        {/* Molten gold body — warm highlight to deep amber, mirrors botanical extracts */}
        <radialGradient id="mhh-medal" cx="38%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#FCEABB" />
          <stop offset="38%" stopColor="#E9BC54" />
          <stop offset="74%" stopColor="#C9942A" />
          <stop offset="100%" stopColor="#8A5E16" />
        </radialGradient>
        <linearGradient id="mhh-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBE4A6" />
          <stop offset="50%" stopColor="#C9942A" />
          <stop offset="100%" stopColor="#7A4F12" />
        </linearGradient>
        <radialGradient id="mhh-fig" cx="42%" cy="28%" r="80%">
          <stop offset="0%" stopColor="#FFF3D2" />
          <stop offset="55%" stopColor="#E3B048" />
          <stop offset="100%" stopColor="#9A6B1C" />
        </radialGradient>
      </defs>

      {/* Organic squircle medallion */}
      <path
        d="M50 4c16.5 0 24.8 4 31 13.2s8.3 22.6 5.2 35-9.3 22.7-21.6 28.9-30.9 7.2-44.3-1.1S4 71.4 4 53 11.3 22.4 23.6 12.2 33.5 4 50 4Z"
        fill="url(#mhh-rim)"
      />
      <path
        d="M50 9.4c14.6 0 22 3.6 27.5 11.7s7.4 20 4.6 31-8.2 20.1-19.1 25.6-27.4 6.4-39.3-1S9 64 9 47.7 15.5 21 26.4 11.9 35.4 9.4 50 9.4Z"
        fill="url(#mhh-medal)"
      />

      {/* Embossed human figure (highlight + shadow for relief) */}
      <g transform="translate(0.6 0.6)" fill="#6f4a14" opacity="0.55">
        <circle cx="50" cy="30" r="6.6" />
        <path d="M50 37.6c-6.4 0-9.6 4.2-9.6 11.4 0 6.3 2.1 10.4 2.1 16.6L39.3 84h6.2l3.1-17.6h2.8L54.5 84h6.2l-3.2-18.4c0-6.2 2.1-10.3 2.1-16.6 0-7.2-3.2-11.4-9.6-11.4Z" />
        <path d="M40.6 49.6 29.8 61.4l3.2 3 9.4-9.8Zm18.8 0 10.8 11.8-3.2 3-9.4-9.8Z" />
      </g>
      <g fill="url(#mhh-fig)">
        <circle cx="49.4" cy="29.4" r="6.6" />
        <path d="M49.4 37c-6.4 0-9.6 4.2-9.6 11.4 0 6.3 2.1 10.4 2.1 16.6L38.7 83.4h6.2L48 65.8h2.8l3.1 17.6h6.2l-3.2-18.4c0-6.2 2.1-10.3 2.1-16.6 0-7.2-3.2-11.4-9.6-11.4Z" />
        <path d="M40 49 29.2 60.8l3.2 3 9.4-9.8Zm18.8 0 10.8 11.8-3.2 3-9.4-9.8Z" />
      </g>
    </svg>
  )
}
