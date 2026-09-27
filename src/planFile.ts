import { ROUTES } from './data'
import { UNITS, autoOn, routeInfo, type Pick, type Picks } from './lib'

// Export format: the same picks shape the app keeps in localStorage, wrapped with an app tag and
// version so a future format change can still read old files.
const APP = 'fefw-planner'
const VERSION = 1

export function downloadPlan(picks: Picks) {
  const json = JSON.stringify({ app: APP, version: VERSION, picks }, null, 2)
  const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `fefw-plan-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
}

// Returns null if the text isn't a plan file. Unknown units/values, and units not recruitable on
// that path, are dropped rather than failing the whole import; redundant Sub picks for
// auto-joiners are dropped like setPick does.
export function parsePlan(text: string): Picks | null {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    return null
  }
  const file = data as { app?: unknown; picks?: unknown }
  if (file?.app !== APP || typeof file.picks !== 'object' || file.picks === null) return null
  const raw = file.picks as Record<string, Record<string, unknown> | undefined>
  return Object.fromEntries(
    ROUTES.map((r) => [
      r,
      Object.fromEntries(
        UNITS.flatMap((c): [string, Pick][] => {
          const v = raw[r]?.[c.name]
          if (!routeInfo(c, r)) return []
          if (v === 'main') return [[c.name, v]]
          if (v === 'bench' && !autoOn(c, r)) return [[c.name, v]]
          return []
        })
      )
    ])
  ) as Picks
}
