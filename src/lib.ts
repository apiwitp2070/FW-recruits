import { CHARACTERS, ROUTES, type Character, type Route, type RouteInfo } from './data'

// 'bench' is shown as "Sub"; the stored value stays 'bench' so saved picks keep working.
export type Pick = 'main' | 'bench'
export type Picks = Record<Route, Record<string, Pick>>

const images = import.meta.glob<string>('./assets/img/*.webp', {
  query: '?url',
  import: 'default',
  eager: true
})
export const imgUrl = (file: string) => images[`./assets/img/${file}`]

// Lords and prologue units are always in the party, so they aren't pickable.
export const UNITS = CHARACTERS.filter(
  (c) => !c.prologue && !(ROUTES as readonly string[]).includes(c.name)
)
export const LORDS = Object.fromEntries(
  ROUTES.map((r) => [r, CHARACTERS.find((c) => c.name === r)!])
) as Record<Route, Character>

export const routeInfo = (c: Character, r: Route) => c.routes[ROUTES.indexOf(r)]
export const isAuto = (info: RouteInfo | null) =>
  !!info && info.sup == null && info.ren == null && !info.note
export const autoOn = (c: Character, r: Route) => isAuto(routeInfo(c, r))

// Auto-joiners are always in the party, defaulting to Sub unless marked Main.
export const status = (picks: Picks, r: Route, c: Character): Pick | undefined =>
  picks[r][c.name] ?? (autoOn(c, r) ? 'bench' : undefined)
export const recruitedAnywhere = (picks: Picks, c: Character) =>
  ROUTES.some((r) => status(picks, r, c))

type Compare = (a: Character, b: Character) => number
export type RosterSort = 'main' | 'sup' | 'ren'

export const byChapter =
  (r: Route): Compare =>
  (a, b) =>
    (routeInfo(a, r)?.ch ?? 0) - (routeInfo(b, r)?.ch ?? 0)

// Auto-joiners have no support/renown requirement, so they sort as 0.
const byStat =
  (key: 'sup' | 'ren', r: Route): Compare =>
  (a, b) =>
    (routeInfo(a, r)?.[key] ?? 0) - (routeInfo(b, r)?.[key] ?? 0) || byChapter(r)(a, b)

export const rosterSorter = (sort: RosterSort, r: Route, picks: Picks): Compare =>
  sort === 'main'
    ? (a, b) =>
        (status(picks, r, a) === 'main' ? 0 : 1) - (status(picks, r, b) === 'main' ? 0 : 1) ||
        byChapter(r)(a, b)
    : byStat(sort, r)
