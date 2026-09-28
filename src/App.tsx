import { useEffect, useRef, useState } from 'react'
import Chips from './components/Chips'
import Help from './components/Help'
import { ClearIcon, FilterIcon } from './components/Icons'
import Roster from './components/Roster'
import RouteTabs from './components/RouteTabs'
import ThemeToggle from './components/ThemeToggle'
import UnitCard from './components/UnitCard'
import ViewToggle, { type View } from './components/ViewToggle'
import { ROUTES, type Character, type Route, type RouteInfo } from './data'
import {
  UNITS,
  autoOn,
  recruitedAnywhere,
  routeInfo,
  status,
  type Pick,
  type Picks,
  type RosterSort
} from './lib'
import { downloadPlan, parsePlan } from './planFile'

const KEY = 'fefw-planner-v1'

type Filter = 'all' | 'need' | 'here'
type GridSort = 'name' | 'sup' | 'ren'
const GRID_SORTS: GridSort[] = ['name', 'sup', 'ren']

interface Saved {
  picks: Picks
  route: Route
  open: boolean
  filter: Filter
  sort: RosterSort
  gsort: GridSort
  view: View
}

const emptyPicks = () => Object.fromEntries(ROUTES.map((r) => [r, {}])) as Picks

function load(): Saved {
  let saved: Partial<Saved> = {}
  try {
    saved = JSON.parse(localStorage.getItem(KEY) ?? '{}')
  } catch {
    // Storage blocked or corrupt: start fresh.
  }
  // Drop picks for units that are no longer pickable (lords/prologue picked in older versions).
  const picks = Object.fromEntries(
    ROUTES.map((r) => [
      r,
      Object.fromEntries(
        Object.entries(saved.picks?.[r] ?? {}).filter(([n]) => UNITS.some((c) => c.name === n))
      )
    ])
  ) as Picks
  return {
    route: 'Cai',
    open: true,
    filter: 'all',
    sort: 'main',
    view: 'full',
    ...saved,
    // Older saves may hold the removed chapter ('default') sort.
    gsort: GRID_SORTS.includes(saved.gsort as GridSort) ? (saved.gsort as GridSort) : 'name',
    picks
  }
}

type Entry = [Character, RouteInfo]
const byName = (a: Entry, b: Entry) => a[0].name.localeCompare(b[0].name)
// Auto-joiners have no support/renown requirement, so they sort as 0.
const gridSorters: Record<GridSort, (a: Entry, b: Entry) => number> = {
  name: byName,
  sup: (a, b) => (a[1].sup ?? 0) - (b[1].sup ?? 0) || byName(a, b),
  ren: (a, b) => (a[1].ren ?? 0) - (b[1].ren ?? 0) || byName(a, b)
}

export default function App() {
  const [state, setState] = useState(load)
  const [query, setQuery] = useState('')
  // Only matters below 1000px, where the filters collapse behind a button.
  const [filtersOpen, setFiltersOpen] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)
  const { picks, route, open, filter, sort, gsort, view } = state

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      // Storage unavailable: picks just won't persist.
    }
  }, [state])

  const patch = (p: Partial<Saved>) => setState((s) => ({ ...s, ...p }))
  const setPick = (r: Route, c: Character, value?: Pick) =>
    setState((s) => {
      const mine = { ...s.picks[r] }
      // Auto-joiners can't be un-recruited; Sub is already their default.
      if (value && !(value === 'bench' && autoOn(c, r))) mine[c.name] = value
      else delete mine[c.name]
      return { ...s, picks: { ...s.picks, [r]: mine } }
    })
  // Drag between recruited lists: the unit leaves `from` and joins `to` with the same Main/Sub.
  const moveUnit = (from: Route, to: Route, c: Character) =>
    setState((s) => {
      const value = s.picks[from][c.name]
      if (!value) return s
      const src = { ...s.picks[from] }
      delete src[c.name]
      const dst = { ...s.picks[to] }
      // Sub is already the default for an auto-joiner on the target.
      if (value === 'bench' && autoOn(c, to)) delete dst[c.name]
      else dst[c.name] = value
      return { ...s, picks: { ...s.picks, [from]: src, [to]: dst } }
    })

  const q = query.trim().toLowerCase()
  const avail: Entry[] = []
  const na: Character[] = []
  for (const c of UNITS) {
    if (q && !c.name.toLowerCase().includes(q)) continue
    const info = routeInfo(c, route)
    if (!info) {
      na.push(c)
      continue
    }
    if (filter === 'need' && recruitedAnywhere(picks, c)) continue
    if (filter === 'here' && !status(picks, route, c)) continue
    avail.push([c, info])
  }
  avail.sort(gridSorters[gsort])
  na.sort((a, b) => a.name.localeCompare(b.name))

  const done = UNITS.filter((c) => recruitedAnywhere(picks, c)).length
  const showNa = na.length > 0 && filter !== 'here'

  return (
    <>
      <header>
        <div className="titleRow">
          <h1>Fortune's Weave · Part I Recruits</h1>
          <div className="headerActions">
            <Help />
            <ThemeToggle />
          </div>
        </div>
        <div className="progress">
          <div className="bar">
            <i style={{ width: `${(done / UNITS.length) * 100}%` }} />
          </div>
          <span>
            {done} / {UNITS.length} recruited
          </span>
          <div className="planActions">
            <button className="planBtn" onClick={() => fileInput.current?.click()}>
              Import
            </button>
            <input
              ref={fileInput}
              type="file"
              accept=".json,application/json"
              hidden
              onChange={async (e) => {
                const file = e.target.files?.[0]
                e.target.value = '' // so picking the same file again still fires onChange
                if (!file) return
                const imported = parsePlan(await file.text())
                if (!imported) return alert("That file isn't a plan exported from this app.")
                const hasPicks = ROUTES.some((r) => Object.keys(picks[r]).length)
                if (!hasPicks || confirm('Replace your current plan with the imported one?'))
                  patch({ picks: imported })
              }}
            />
            <button className="planBtn" onClick={() => downloadPlan(picks)}>
              Export
            </button>
            <button
              className="reset"
              onClick={() =>
                confirm('Clear all picks on every path?') && patch({ picks: emptyPicks() })
              }
            >
              Reset all
            </button>
          </div>
        </div>
      </header>

      <main>
        <RouteTabs picks={picks} route={route} onSelect={(route) => patch({ route })} />
        <Roster
          picks={picks}
          open={open}
          sort={sort}
          onSort={(sort) => patch({ sort })}
          onToggle={() => patch({ open: !open })}
          onFlip={(r, c) => setPick(r, c, status(picks, r, c) === 'main' ? 'bench' : 'main')}
          onRemove={(r, c) => setPick(r, c, undefined)}
          onMove={moveUnit}
        />

        <h2 className="unitsTitle">All Units</h2>
        <div className="unitsBar">
          <button
            className={`chip filterToggle ${filtersOpen ? 'on' : ''}`}
            aria-expanded={filtersOpen}
            aria-controls="filterBody"
            onClick={() => setFiltersOpen(!filtersOpen)}
          >
            <FilterIcon />
            Filters
            {/* Flags a non-default filter or sort while the panel is collapsed. */}
            {(filter !== 'all' || gsort !== 'name') && (
              <span className="dot" aria-label="(active)" />
            )}
          </button>
          <div className="searchGroup">
            <div className="searchBox">
              <input
                type="search"
                placeholder="Search name…"
                aria-label="Search units by name"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query && (
                <button className="clearBtn" aria-label="Clear search" onClick={() => setQuery('')}>
                  <ClearIcon />
                </button>
              )}
            </div>
            <ViewToggle value={view} onChange={(view) => patch({ view })} />
          </div>
          {/* Last in the DOM so below 1000px it wraps onto its own line under the row (and Tab order matches); from 1000px CSS moves it to the front. */}
          <div id="filterBody" className={`toolbar filterBody ${filtersOpen ? 'open' : ''}`}>
            <div className="toolGroup">
              <span className="label">Filter</span>
              <Chips
                options={[
                  ['all', 'All'],
                  ['need', 'Not recruited'],
                  ['here', 'On this path']
                ]}
                value={filter}
                onChange={(filter) => patch({ filter })}
              />
            </div>
            <div className="toolGroup">
              <span className="label">Sort</span>
              <Chips
                options={[
                  ['name', 'Name'],
                  ['sup', 'Support'],
                  ['ren', 'Renown']
                ]}
                value={gsort}
                onChange={(gsort) => patch({ gsort })}
              />
            </div>
          </div>
        </div>

        {/* Min-height keeps the page tall enough that a short (searched/filtered) result list
            lands right under the sticky bars instead of the page scrolling back up. */}
        <div className="results">
          <div className="grid">
            {avail.map(([c, info]) => (
              <UnitCard
                key={c.name}
                c={c}
                info={info}
                route={route}
                picks={picks}
                compact={view === 'compact'}
                onSet={(v) => setPick(route, c, picks[route][c.name] === v ? undefined : v)}
              />
            ))}
            {!avail.length && <div className="sub">Nothing here.</div>}
          </div>
          {showNa && (
            <>
              <h2>Not recruitable on this path</h2>
              <div className="grid">
                {na.map((c) => (
                  <UnitCard
                    key={c.name}
                    c={c}
                    info={null}
                    route={route}
                    picks={picks}
                    compact={view === 'compact'}
                    onSet={() => {}}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      <footer>
        Recruitment data from the{' '}
        <a
          href="https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/620957"
          target="_blank"
          rel="noopener"
        >
          Game8 recruitment guide
        </a>
        .
      </footer>
    </>
  )
}
