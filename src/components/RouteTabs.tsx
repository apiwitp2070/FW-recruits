import type { CSSProperties } from 'react'
import { ROUTES, type Route } from '../data'
import { LORDS, UNITS, imgUrl, status, type Picks } from '../lib'

// Each house's card background in the official key art, so the banner art blends into it.
const HOUSE_COLOR: Record<Route, string> = {
  Cai: '#3a5489',
  Dietrich: '#69548a',
  Theodora: '#735d22',
  Leda: '#93315a'
}

interface Props {
  picks: Picks
  route: Route
  onSelect: (route: Route) => void
}

export default function RouteTabs({ picks, route, onSelect }: Props) {
  return (
    <div className="routeTabs" role="tablist" aria-label="Path to edit">
      {ROUTES.map((r) => {
        const on = r === route
        return (
          <button
            key={r}
            role="tab"
            aria-selected={on}
            className={`routeTab ${on ? 'on' : ''}`}
            style={{ '--house': HOUSE_COLOR[r] } as CSSProperties}
            onClick={() => onSelect(r)}
          >
            {/* Always rendered (hidden by CSS until selected) so every banner downloads with the
                page and the first switch to a lord doesn't wait on the network. */}
            <img
              className="bannerArt"
              src={imgUrl(`banner-${r.toLowerCase()}.webp`)}
              alt=""
              draggable={false}
            />
            {/* Stays in the layout (fading out when selected) so the name slides from where it was. */}
            <img className="portrait" src={imgUrl(LORDS[r].img)} alt="" draggable={false} />
            <span className="spacer" />
            <span className="tabName">{r}</span>
            <span className="count" title="Recruited on this path, lord included">
              {1 + UNITS.filter((c) => status(picks, r, c)).length}
            </span>
          </button>
        )
      })}
    </div>
  )
}
