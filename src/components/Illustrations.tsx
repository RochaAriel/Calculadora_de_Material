export function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 1.5 23 7l-11 5.5L1 7z" />
        <path d="m3.6 10.4L1 11.8l11 5.5 11-5.5-2.6-1.4L12 14.6z" />
        <path d="m3.6 15.2L1 16.6l11 5.5 11-5.5-2.6-1.4L12 19.4z" />
      </svg>
      <span>
        Forma<b>3D</b>
      </span>
    </span>
  )
}

const WINDINGS = Array.from({ length: 11 }, (_, i) => 19 + i * 2.6)

/** Carretel visto em leve perspectiva, com o filamento na cor informada. */
export function Spool({ color }: { color: string }) {
  return (
    <svg className="spool" viewBox="0 0 64 64" aria-hidden="true">
      <ellipse cx="32" cy="59.5" rx="25" ry="2.5" fill="#0f172a" opacity=".12" />
      <ellipse cx="45" cy="31" rx="15" ry="27" fill="#1b2230" />
      <ellipse cx="43" cy="31" rx="15" ry="27" fill="#2b3445" />
      <path d="M19 8.5h24c7 0 12 10 12 22.500s-5 22.500-12 22.500H19z" fill={color} />
      <g fill="none" stroke="#0f172a" strokeOpacity=".16" strokeWidth=".8">
        {WINDINGS.map((x) => (
          <path key={x} d={`M${x} 8.500c7 0 12 10 12 22.500s-5 22.500-12 22.500`} />
        ))}
      </g>
      <path d="M20 12h25c3 1 5 4 6.500 8H30z" fill="#fff" opacity=".2" />
      <ellipse cx="21" cy="31" rx="15" ry="27" fill="#1b2230" />
      <ellipse cx="19" cy="31" rx="15" ry="27" fill="#333d50" />
      <ellipse cx="19" cy="31" rx="12.500" ry="23.500" fill="#262e3d" />
      <ellipse cx="19" cy="31" rx="6" ry="11" fill="#414d63" />
      <ellipse cx="19.500" cy="31" rx="3.600" ry="7" fill="#0f141d" />
    </svg>
  )
}

/** Vaso em malha: um perfil com barriga e cintura, girado em hélice nos dois sentidos. */
function buildVase(): string[] {
  const STEPS = 28
  const LINES = 30
  const point = (angle: number, t: number) => {
    const radius = 62 + 20 * Math.sin(t * Math.PI * 1.7 + 0.5)
    const x = 110 + Math.cos(angle) * radius
    const y = 24 + t * 150 + Math.sin(angle) * radius * 0.24
    return `${x.toFixed(1)} ${y.toFixed(1)}`
  }
  const paths: string[] = []
  for (const direction of [1, -1]) {
    for (let line = 0; line < LINES; line++) {
      const start = (line / LINES) * Math.PI * 2
      const points = Array.from({ length: STEPS + 1 }, (_, i) => {
        const t = i / STEPS
        return point(start + direction * t * 1.6, t)
      })
      paths.push(`M${points.join('L')}`)
    }
  }
  for (const t of [0, 0.02, 0.98, 1]) {
    const ring = Array.from({ length: 49 }, (_, i) => point((i / 48) * Math.PI * 2, t))
    paths.push(`M${ring.join('L')}`)
  }
  return paths
}

const VASE_PATH = buildVase().join('')

export function WireVase() {
  return (
    <svg className="wire-vase" viewBox="0 0 220 200" aria-hidden="true">
      <path d={VASE_PATH} fill="none" stroke="#fff" strokeWidth=".6" />
    </svg>
  )
}
