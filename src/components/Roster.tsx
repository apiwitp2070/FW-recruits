import { useState } from 'react'
import { ROUTES, type Character, type Route } from '../data'
import {
  LORDS,
  UNITS,
  autoOn,
  byChapter,
  imgUrl,
  rosterSorter,
  routeInfo,
  status,
  type Picks,
  type RosterSort
} from '../lib'
import Chips from './Chips'
import { ClearIcon } from './Icons'

interface Props {
  picks: Picks
  open: boolean
  sort: RosterSort
  onSort: (sort: RosterSort) => void
  onToggle: () => void
  onFlip: (route: Route, c: Character) => void
  onRemove: (route: Route, c: Character) => void
  onMove: (from: Route, to: Route, c: Character) => void
}

// The unit being dragged and the list it came from (native drag-and-drop, so mouse/desktop only).
interface Drag {
  from: Route
  c: Character
}

// Lord and auto-joiner rows can't be removed; an empty slot keeps their tags aligned with the rest.
const RemoveSlot = () => <span className="removeSlot" aria-hidden="true" />

function Stat({ icon, label, value }: { icon: string; label: string; value?: number }) {
  return (
    <span className="stat" title={`${label} ${value ?? '—'}`}>
      <img src={imgUrl(`icon-${icon}.webp`)} alt={label} draggable={false} />
      <span className="val">{value ?? '–'}</span>
    </span>
  )
}

export default function Roster(props: Props) {
  const { picks, open, sort, onSort, onToggle, onFlip, onRemove, onMove } = props
  const [drag, setDrag] = useState<Drag | null>(null)
  const [over, setOver] = useState<Route | null>(null)
  // A list accepts the unit only if it's another path where that unit can be recruited and
  // isn't already (picked or auto-joined).
  const accepts = (r: Route) =>
    !!drag && r !== drag.from && !!routeInfo(drag.c, r) && !status(picks, r, drag.c)
  const endDrag = () => {
    setDrag(null)
    setOver(null)
  }

  return (
    <section className="panel">
      <h2>
        <button className="panelToggle" aria-expanded={open} onClick={onToggle}>
          Recruited Units <span className="chev">{open ? '▲' : '▼'}</span>
        </button>
      </h2>
      {open && (
        <div className="panelBody">
          <div className="panelSort">
            <span className="label">Sort</span>
            <Chips
              options={[
                ['main', 'Main first'],
                ['sup', 'Support'],
                ['ren', 'Renown']
              ]}
              value={sort}
              onChange={onSort}
            />
          </div>
          <div className="roster">
            {ROUTES.map((r) => {
              const auto = UNITS.filter((c) => autoOn(c, r)).sort(byChapter(r))
              const list = UNITS.filter((c) => !autoOn(c, r) && status(picks, r, c)).sort(
                rosterSorter(sort, r, picks)
              )
              return (
                <div
                  key={r}
                  className={`col ${over === r ? 'dropOver' : ''}`}
                  onDragOver={(e) => {
                    if (!accepts(r)) return // not calling preventDefault = drop not allowed
                    e.preventDefault()
                    e.dataTransfer.dropEffect = 'move'
                    setOver(r)
                  }}
                  onDragLeave={(e) => {
                    // Ignore leaves into the column's own children.
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) setOver(null)
                  }}
                  onDrop={(e) => {
                    e.preventDefault()
                    if (drag && accepts(r)) onMove(drag.from, r, drag.c)
                    endDrag()
                  }}
                >
                  <div className="row lord">
                    <span>
                      <img src={imgUrl(LORDS[r].img)} alt="" draggable={false} />
                      {r}
                    </span>
                    <span className="right">
                      <span className="tag lord">Lord</span>
                      <RemoveSlot />
                    </span>
                  </div>
                  {[...auto, ...list].map((c) => {
                    const s = status(picks, r, c)
                    const info = routeInfo(c, r)
                    // Only removable rows move; the lord and auto-joiners are fixed to their path.
                    const movable = !autoOn(c, r)
                    const dragged = drag?.from === r && drag.c === c
                    return (
                      <div
                        key={c.name}
                        className={`row ${movable ? 'movable' : ''} ${dragged ? 'dragging' : ''}`}
                      >
                        {/* Portrait, name and stats start a drag; only the tag/remove area keeps a normal cursor. */}
                        <span
                          className="handle"
                          draggable={movable}
                          onDragStart={(e) => {
                            const row = e.currentTarget.parentElement!
                            const box = row.getBoundingClientRect()
                            // Show the whole row as the drag preview, held where it was grabbed.
                            e.dataTransfer.setDragImage(
                              row,
                              e.clientX - box.left,
                              e.clientY - box.top
                            )
                            e.dataTransfer.effectAllowed = 'move'
                            // Firefox only starts a drag when some data is set.
                            e.dataTransfer.setData('text/plain', c.name)
                            setDrag({ from: r, c })
                          }}
                          onDragEnd={endDrag}
                        >
                          <img src={imgUrl(c.img)} alt="" draggable={false} />
                          <span className="nm">{c.name}</span>
                          {!autoOn(c, r) && (
                            <span className="stats">
                              <Stat icon="support" label="Support Lv" value={info?.sup} />
                              <Stat icon="renown" label="Renown" value={info?.ren} />
                            </span>
                          )}
                        </span>
                        <span className="right">
                          <button
                            className={`tag ${s}`}
                            title="Switch Main / Sub"
                            onClick={() => onFlip(r, c)}
                          >
                            {s === 'main' ? 'Main' : 'Sub'}
                          </button>
                          {autoOn(c, r) ? (
                            <RemoveSlot />
                          ) : (
                            <button
                              className="removeBtn"
                              aria-label={`Remove ${c.name} from ${r}`}
                              title={`Remove from ${r}`}
                              onClick={() => onRemove(r, c)}
                            >
                              <ClearIcon />
                            </button>
                          )}
                        </span>
                      </div>
                    )
                  })}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </section>
  )
}
