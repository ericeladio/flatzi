import type { CSSProperties } from 'react'
import type { Route } from '../lib/router'

type RouteName = Route['name']

interface BubbleStyle extends CSSProperties {
  '--bubble-opacity'?: string
  '--bubble-drift'?: string
  '--bubble-static-y'?: string
}

interface Bubble {
  cx: number
  cy: number
  r: number
  duration: number
  phase: number
  drift: number
  opacity: number
}

const BUBBLE_RISE = 1180

const BUBBLES: readonly Bubble[] = [
  { cx: 92, cy: 960, r: 6.4, duration: 32, phase: 0.1, drift: 18, opacity: 0.16 },
  { cx: 166, cy: 1010, r: 4, duration: 22, phase: 0.26, drift: -10, opacity: 0.2 },
  { cx: 274, cy: 950, r: 8.8, duration: 35, phase: 0.42, drift: 14, opacity: 0.13 },
  { cx: 382, cy: 1030, r: 4.8, duration: 24, phase: 0.58, drift: -16, opacity: 0.18 },
  { cx: 472, cy: 980, r: 7.2, duration: 29, phase: 0.72, drift: 22, opacity: 0.12 },
  { cx: 540, cy: 1020, r: 4.2, duration: 20, phase: 0.2, drift: -12, opacity: 0.22 },
  { cx: 590, cy: 940, r: 10.4, duration: 37, phase: 0.36, drift: 20, opacity: 0.11 },
  { cx: 640, cy: 1050, r: 4, duration: 19, phase: 0.08, drift: 8, opacity: 0.2 },
  { cx: 672, cy: 1000, r: 5.6, duration: 26, phase: 0.52, drift: -18, opacity: 0.18 },
  { cx: 704, cy: 1040, r: 4, duration: 18, phase: 0.6, drift: -6, opacity: 0.22 },
  { cx: 730, cy: 960, r: 4.4, duration: 21, phase: 0.66, drift: 10, opacity: 0.24 },
  { cx: 768, cy: 1040, r: 7.8, duration: 31, phase: 0.12, drift: -14, opacity: 0.12 },
  { cx: 796, cy: 930, r: 4.2, duration: 20, phase: 0.28, drift: -8, opacity: 0.2 },
  { cx: 832, cy: 970, r: 4.8, duration: 23, phase: 0.46, drift: 16, opacity: 0.2 },
  { cx: 860, cy: 1050, r: 6.2, duration: 28, phase: 0.34, drift: 12, opacity: 0.14 },
  { cx: 892, cy: 1010, r: 8.8, duration: 34, phase: 0.3, drift: -20, opacity: 0.12 },
  { cx: 944, cy: 950, r: 4.4, duration: 22, phase: 0.62, drift: 12, opacity: 0.22 },
  { cx: 1020, cy: 1000, r: 6.8, duration: 28, phase: 0.74, drift: -16, opacity: 0.15 },
  { cx: 1100, cy: 960, r: 11, duration: 38, phase: 0.18, drift: 24, opacity: 0.1 },
  { cx: 1180, cy: 1030, r: 5.2, duration: 25, phase: 0.5, drift: -12, opacity: 0.18 },
  { cx: 1256, cy: 970, r: 7.6, duration: 30, phase: 0.4, drift: 18, opacity: 0.12 },
  { cx: 1332, cy: 1000, r: 4.4, duration: 21, phase: 0.68, drift: -10, opacity: 0.2 },
  { cx: 1398, cy: 950, r: 6, duration: 27, phase: 0.56, drift: 14, opacity: 0.14 },
]

export function WhaleMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path
        d="M3.6 17.4c0-5.1 4.2-9.1 9.5-9.1 4.3 0 7.9 2.4 9.4 6l4.3-3.1c1-.7 2.3.4 1.7 1.5l-2 3.9 1.8 3.7c.5 1.1-.7 2.1-1.7 1.4l-4-2.7c-1.5 3.2-4.6 5.3-8.5 5.3h-1.7c-4.9 0-8.8-2.9-8.8-6.9Z"
        fill="currentColor"
      />
      <circle cx="9.4" cy="15.1" r="1.05" fill="var(--bg)" />
      <path
        d="M5.9 19.5c1.2 1 2.7 1.5 4.4 1.4"
        fill="none"
        stroke="var(--bg)"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M11.6 6.3c.2-1.8 1.3-3.1 3-3.6M11.6 6.3c-.9-.8-2-1.1-3.2-.7M11.6 6.3c1-.7 2.1-.8 3.2-.3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.72"
      />
    </svg>
  )
}

function RouteDetail({ route }: { route: RouteName }) {
  if (route === 'catalog') {
    return (
      <g className="ocean-companion__detail">
        <path
          d="M7.5 32c3.5 1.6 7.2 1.4 10.4-.3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.38"
        />
        <path
          d="M10.2 30.8c-.9-3.7.3-6 3.4-7.2.1 2.6 1.3 4.1 3.5 4.7-2.3 1.4-4.5 2.2-6.9 2.5Z"
          fill="currentColor"
          opacity="0.7"
        />
      </g>
    )
  }

  if (route === 'course') {
    return (
      <g className="ocean-companion__detail">
        <path
          d="M7 31.5c3.7-5.2 8.7-5.8 14.2-1.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeDasharray="2 3"
          opacity="0.55"
        />
        <circle cx="7" cy="31.5" r="1.5" fill="currentColor" opacity="0.85" />
        <path d="M20.5 27.2v-5l4 1.6-4 1.6" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" opacity="0.5" />
      </g>
    )
  }

  if (route === 'progress') {
    return (
      <g className="ocean-companion__detail">
        <path d="M63 15.5 53.5 10M63 15.5l9.5-5.5" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
        <path d="M59.2 32 60.7 18h4.7L67 32H59.2Z" fill="currentColor" opacity="0.55" />
        <path d="M59.4 18h7.3l-1-3.2h-5.3L59.4 18Z" fill="currentColor" opacity="0.8" />
        <rect x="61.2" y="20.5" width="3.7" height="1.5" rx="0.75" fill="var(--bg)" opacity="0.55" />
      </g>
    )
  }

  return (
    <g className="ocean-companion__detail">
      <path d="M6 27c3-1.7 5.5-1.7 7.6 0v6.2c-2.1-1.6-4.6-1.6-7.6 0V27Z" fill="currentColor" opacity="0.62" />
      <path d="M13.6 27c2.1-1.7 4.6-1.7 7.6 0v6.2c-3-1.6-5.5-1.6-7.6 0V27Z" fill="currentColor" opacity="0.36" />
      <path d="M13.6 27v6.2" stroke="var(--bg)" strokeWidth="0.9" opacity="0.5" />
    </g>
  )
}

export function OceanCompanion({ route }: { route: RouteName }) {
  return (
    <div className="ocean-companion" aria-hidden="true" data-route={route}>
      <svg key={route} className="ocean-companion__svg" viewBox="0 0 72 44" focusable="false">
        <RouteDetail route={route} />
        <g className="ocean-companion__boat">
          <path d="M28.5 31.8h26l-4.4 5.5H33.2l-4.7-5.5Z" fill="currentColor" opacity="0.92" />
          <path d="M41.5 10.5v21.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M43 13.2 51.5 30H43V13.2Z" fill="currentColor" opacity="0.68" />
          <path d="M40 17.2 33.8 30H40V17.2Z" fill="currentColor" opacity="0.38" />
          <path d="M41.5 10.5l5.2 2.2-5.2 2.2v-4.4Z" fill="currentColor" opacity="0.85" />
        </g>
        <g className="ocean-companion__waves">
          <path d="M-2 36c6-2.4 11 2.4 17 0s11 2.4 17 0 11 2.4 17 0 11 2.4 17 0 8-1.6 12 0" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.32" />
          <path d="M-2 40c6-2.4 11 2.4 17 0s11 2.4 17 0 11 2.4 17 0 11 2.4 17 0 8-1.6 12 0" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.16" />
        </g>
        <g className="ocean-companion__bubbles" fill="none" stroke="currentColor" strokeWidth="1">
          <circle cx="24" cy="21" r="1.5" opacity="0.5" />
          <circle cx="56" cy="13" r="1" opacity="0.35" />
          <circle cx="61" cy="24" r="2" opacity="0.3" />
        </g>
      </svg>
    </div>
  )
}

export function OceanBackdrop() {
  return (
    <div className="ocean-backdrop" aria-hidden="true">
      <svg className="ocean-backdrop__svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" focusable="false">
        <g className="ocean-backdrop__bubbles">
          {BUBBLES.map((bubble, index) => (
            <circle
              key={index}
              className="ocean-bubble"
              cx={bubble.cx}
              cy={bubble.cy}
              r={bubble.r}
              style={
                {
                  animationDuration: `${bubble.duration}s`,
                  animationDelay: `-${(bubble.phase * bubble.duration).toFixed(1)}s`,
                  '--bubble-opacity': String(bubble.opacity),
                  '--bubble-drift': `${bubble.drift}px`,
                  '--bubble-static-y': `${-Math.round(bubble.phase * BUBBLE_RISE)}px`,
                } as BubbleStyle
              }
            />
          ))}
        </g>
      </svg>
    </div>
  )
}
