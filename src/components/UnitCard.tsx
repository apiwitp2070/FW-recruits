import { ROUTES, type Character, type Route, type RouteInfo } from '../data'
import { LORDS, imgUrl, isAuto, status, type Pick, type Picks } from '../lib'

interface Props {
  c: Character
  // null = not recruitable on this path.
  info: RouteInfo | null
  route: Route
  picks: Picks
  // Compact drops the join/requirement/condition lines, keeping just the header and actions.
  compact: boolean
  onSet: (value: Pick) => void
}

export default function UnitCard({ c, info, route, picks, compact, onSet }: Props) {
  const mine = info ? status(picks, route, c) : undefined
  const elsewhere = ROUTES.filter((r) => r !== route && status(picks, r, c))
  const cls = !info ? 'na' : (mine ?? (elsewhere.length ? 'elsewhere' : 'need'))

  // Recruitable cards render the same slots (empty when unused) so they share one height;
  // not-recruitable cards show only the header row.
  return (
    <div className={`card ${cls} ${compact ? 'compact' : ''}`}>
      <div className="top">
        <img className="pic" src={imgUrl(c.img)} alt="" loading="lazy" draggable={false} />
        <div>
          <div className="name">{c.name}</div>
          <div className="ch">{info && (info.ch === 0 ? 'Prologue' : `Chapter ${info.ch}`)}</div>
        </div>
        {elsewhere.length > 0 && (
          <div className="others">
            {elsewhere.map((r) => {
              const s = status(picks, r, c)
              return (
                <span
                  key={r}
                  className={`lordMark ${s}`}
                  title={`${r} · ${s === 'main' ? 'Main' : 'Sub'}`}
                >
                  <img src={imgUrl(LORDS[r].img)} alt={r} draggable={false} />
                </span>
              )
            })}
          </div>
        )}
      </div>
      {info && (
        <>
          {!compact && (
            <>
              {isAuto(info) ? (
                <div className="req auto">Joins automatically</div>
              ) : (
                <div className="req">
                  <span>
                    Support <b>Lv {info.sup}</b>
                  </span>
                  <span>
                    Renown <b>{info.ren}</b>
                  </span>
                </div>
              )}
              <div className="note">{info.note}</div>
            </>
          )}
          <div className="actions">
            <button className={mine === 'main' ? 'on-main' : ''} onClick={() => onSet('main')}>
              ★ Main
            </button>
            <button className={mine === 'bench' ? 'on-bench' : ''} onClick={() => onSet('bench')}>
              Sub
            </button>
          </div>
        </>
      )}
    </div>
  )
}
