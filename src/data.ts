// Source: game8.co Fire Emblem: Fortune's Weave recruitment guide (archives/620957, 619779)
// routes[i] order matches ROUTES; null = not recruitable on that path in Part I.
// ch = chapter it becomes available (0 = Prologue), sup = Support Lv, ren = Renown,
// note = negotiation/extra condition. img = file name in src/assets/img.

export const ROUTES = ['Cai', 'Dietrich', 'Theodora', 'Leda'] as const
export type Route = (typeof ROUTES)[number]

export interface RouteInfo {
  ch: number
  sup?: number
  ren?: number
  note?: string
}

export interface Character {
  name: string
  img: string
  routes: (RouteInfo | null)[]
  prologue?: boolean
}

export const CHARACTERS: Character[] = [
  { name: 'Eshmel', img: 'eshmel.webp', routes: [{ ch: 0 }, null, null, null], prologue: true },
  { name: 'Hong Hua', img: 'hong-hua.webp', routes: [{ ch: 0 }, null, null, null], prologue: true },
  { name: 'Troy', img: 'troy.webp', routes: [{ ch: 0 }, null, null, null], prologue: true },
  { name: 'Cai', img: 'cai.webp', routes: [{ ch: 1 }, null, null, null] },
  { name: 'Dietrich', img: 'dietrich.webp', routes: [null, { ch: 1 }, null, null] },
  { name: 'Theodora', img: 'theodora.webp', routes: [null, null, { ch: 1 }, null] },
  { name: 'Leda', img: 'leda.webp', routes: [null, null, null, { ch: 1 }] },
  {
    name: 'Tialla',
    img: 'tialla.webp',
    routes: [
      { ch: 1 },
      { ch: 4, sup: 3, ren: 9, note: "Clear Cai's Paralogue then give 3000 gold." },
      { ch: 5, sup: 3, ren: 10, note: "Clear Cai's Paralogue then give 3000 gold." },
      { ch: 4, sup: 3, ren: 8, note: "Clear Cai's Paralogue then give 3000 gold." }
    ]
  },
  {
    name: 'Peter',
    img: 'peter.webp',
    routes: [
      { ch: 1 },
      { ch: 4, sup: 3, ren: 9, note: 'Give Peter 1 Phantom Ginji' },
      { ch: 5, sup: 3, ren: 7, note: 'Give Peter 1 Phantom Ginji' },
      { ch: 4, sup: 3, ren: 10, note: 'Give Peter 1 Phantom Ginji' }
    ]
  },
  {
    name: 'Ultand',
    img: 'ultand.webp',
    routes: [
      { ch: 6 },
      { ch: 4, sup: 3, ren: 5, note: "Give Ultand Her Mother's Gift" },
      { ch: 5, sup: 3, ren: 6, note: "Give Ultand Her Mother's Gift" },
      { ch: 4, sup: 3, ren: 8, note: "Give Ultand Her Mother's Gift" }
    ]
  },
  {
    name: 'Fabio',
    img: 'fabio.webp',
    routes: [
      null,
      { ch: 1 },
      null,
      { ch: 4, sup: 3, ren: 9, note: "Clear Dietrich's Paralogue and complete Fabio's request." }
    ]
  },
  {
    name: 'Esmeralda',
    img: 'esmeralda.webp',
    routes: [
      { ch: 5, sup: 2, ren: 7, note: "Complete Esmeralda's Request" },
      { ch: 2 },
      { ch: 5, sup: 3, ren: 9, note: "Complete Esmeralda's Request" },
      { ch: 4, sup: 3, ren: 6, note: "Complete Esmeralda's Request" }
    ]
  },
  {
    name: 'Mikaela',
    img: 'mikaela.webp',
    routes: [
      { ch: 5, sup: 3, ren: 5, note: 'Give 3000 Gold to Mikaela.' },
      { ch: 4 },
      { ch: 5, sup: 3, ren: 8, note: 'Give 3000 Gold to Mikaela.' },
      { ch: 4, sup: 3, ren: 6, note: 'Give 3000 Gold to Mikaela.' }
    ]
  },
  { name: 'Bonaventure', img: 'bonaventure.webp', routes: [null, null, { ch: 1 }, null] },
  { name: 'Tobias', img: 'tobias.webp', routes: [null, null, { ch: 1 }, null] },
  {
    name: 'Lilian',
    img: 'lilian.webp',
    routes: [
      { ch: 4, sup: 2, ren: 8, note: 'Give 5000 Gold to Lilian.' },
      { ch: 4, sup: 2, ren: 8, note: 'Give 5000 Gold to Lilian.' },
      { ch: 4 },
      { ch: 4, sup: 2, ren: 7, note: 'Give 5000 Gold to Lilian.' }
    ]
  },
  {
    name: 'Lysander',
    img: 'lysander.webp',
    routes: [
      { ch: 4, sup: 3, ren: 8, note: 'Give 5 Iron Spears to Lysander.' },
      { ch: 4, sup: 3, ren: 6, note: 'Give 5 Iron Spears to Lysander.' },
      { ch: 4 },
      { ch: 4, sup: 3, ren: 7, note: 'Give 5 Iron Spears to Lysander.' }
    ]
  },
  {
    name: 'Buccar',
    img: 'buccar.webp',
    routes: [
      null,
      { ch: 4, sup: 3, ren: 8, note: "Clear Leda's Paralogue" },
      { ch: 5, sup: 3, ren: 8, note: "Clear Leda's Paralogue" },
      { ch: 1 }
    ]
  },
  {
    name: 'Sirocco',
    img: 'sirocco.webp',
    routes: [
      { ch: 4, sup: 3, ren: 9, note: 'Give Sirocco a copy of the Monument Verse' },
      { ch: 5, sup: 3, ren: 9, note: 'Give Sirocco a copy of the Monument Verse' },
      { ch: 5, sup: 1, ren: 5, note: 'Give Sirocco a copy of the Monument Verse' },
      { ch: 1 }
    ]
  },
  {
    name: 'Olympia',
    img: 'olympia.webp',
    routes: [
      { ch: 4, sup: 3, ren: 8, note: 'Give Olympia Scarlet Drops' },
      { ch: 5, sup: 3, ren: 6, note: 'Give Olympia Scarlet Drops' },
      { ch: 5, sup: 3, ren: 9, note: 'Give Olympia Scarlet Drops' },
      { ch: 3 }
    ]
  },
  {
    name: 'Mu',
    img: 'mu.webp',
    routes: [
      { ch: 4, sup: 3, ren: 9, note: 'Give Mu 3 Glirmosa' },
      { ch: 5, sup: 3, ren: 7, note: 'Give Mu 3 Glirmosa' },
      { ch: 5, sup: 3, ren: 9, note: 'Give Mu 3 Glirmosa' },
      { ch: 1 }
    ]
  },
  {
    name: 'Gaitz',
    img: 'gaitz.webp',
    routes: [
      null,
      { ch: 4, sup: 3, ren: 10, note: "Clear Bertrand's Paralogue and reach Chapter 12." },
      null,
      null
    ]
  },
  {
    name: 'Dante',
    img: 'dante.webp',
    routes: [
      { ch: 5, sup: 3, ren: 10, note: 'Give 8000 Gold to Dante.' },
      { ch: 4, sup: 2, ren: 8, note: 'Give 8000 Gold to Dante.' },
      { ch: 5, sup: 3, ren: 6, note: 'Give 8000 Gold to Dante.' },
      { ch: 4, sup: 3, ren: 10, note: 'Give 8000 Gold to Dante.' }
    ]
  },
  {
    name: 'Ursula',
    img: 'ursula.webp',
    routes: [
      { ch: 4, sup: 3, ren: 10, note: "Complete Talimun's Paralogue then select Agree 3 times" },
      { ch: 4, sup: 3, ren: 7, note: "Complete Talimun's Paralogue then select Agree 3 times" },
      { ch: 5, sup: 3, ren: 9, note: "Complete Talimun's Paralogue then select Agree 3 times" },
      null
    ]
  },
  {
    name: 'Simon',
    img: 'simon.webp',
    routes: [
      { ch: 5, sup: 3, ren: 8, note: 'Pay 500 Gold and pick tails on coin toss.' },
      { ch: 4, sup: 3, ren: 7, note: 'Pay 500 Gold and pick tails on coin toss.' },
      { ch: 5, sup: 3, ren: 7, note: 'Pay 500 Gold and pick tails on coin toss.' },
      { ch: 4, sup: 3, ren: 6, note: 'Pay 500 Gold and pick tails on coin toss.' }
    ]
  },
  {
    name: 'Diego',
    img: 'diego.webp',
    routes: [
      { ch: 3, sup: 3, ren: 10, note: "Clear Orchel's Regret Paralogue" },
      { ch: 4, sup: 3, ren: 9, note: "Clear Orchel's Regret Paralogue" },
      { ch: 5, sup: 2, ren: 8, note: "Clear Orchel's Regret Paralogue" },
      { ch: 4, sup: 3, ren: 8, note: "Clear Orchel's Regret Paralogue" }
    ]
  },
  {
    name: 'Ninae',
    img: 'ninae.webp',
    routes: [
      { ch: 3, sup: 3, ren: 6, note: 'Give 1 Paradise Fish to Ninae.' },
      { ch: 4, sup: 3, ren: 8, note: 'Give 1 Paradise Fish to Ninae.' },
      { ch: 5, sup: 3, ren: 6, note: 'Give 1 Paradise Fish to Ninae.' },
      { ch: 4, sup: 3, ren: 8, note: 'Give 1 Paradise Fish to Ninae.' }
    ]
  },
  {
    name: 'Sha Lan',
    img: 'sha-lan.webp',
    routes: [
      null,
      {
        ch: 4,
        sup: 3,
        ren: 10,
        note: "Clear Anatolia's Paralogue and answer questions correctly."
      },
      null,
      { ch: 4, sup: 3, ren: 8, note: "Clear Anatolia's Paralogue and answer questions correctly." }
    ]
  },
  {
    name: 'Nezha',
    img: 'nezha.webp',
    routes: [
      { ch: 5, sup: 3, ren: 6, note: 'Give 3 Sandworm Meat to Nezha.' },
      { ch: 4, sup: 3, ren: 10, note: 'Give 3 Sandworm Meat to Nezha.' },
      { ch: 5, sup: 2, ren: 6, note: 'Give 3 Sandworm Meat to Nezha.' },
      { ch: 4, sup: 3, ren: 9, note: 'Give 3 Sandworm Meat to Nezha.' }
    ]
  },
  {
    name: 'Guzran',
    img: 'guzran.webp',
    routes: [
      { ch: 3, sup: 1, ren: 2 },
      { ch: 4, sup: 3, ren: 8 },
      { ch: 5, sup: 3, ren: 8 },
      { ch: 4, sup: 1, ren: 3 }
    ]
  },
  {
    name: 'Io',
    img: 'io.webp',
    routes: [
      { ch: 3, sup: 3, ren: 10, note: 'Give 4000 Gold to Io.' },
      { ch: 4, sup: 2, ren: 3, note: 'Give 800 Gold to Io.' },
      { ch: 5, sup: 3, ren: 10, note: 'Give 4000 Gold to Io.' },
      { ch: 4, sup: 1, ren: 6, note: 'Give 1500 Gold to Io.' }
    ]
  },
  {
    name: 'Catania',
    img: 'catania.webp',
    routes: [
      { ch: 3, sup: 3, ren: 10 },
      { ch: 4, sup: 1, ren: 8 },
      { ch: 5, sup: 3, ren: 7 },
      { ch: 4, sup: 1, ren: 2 }
    ]
  },
  {
    name: 'Nydine',
    img: 'nydine.webp',
    routes: [
      { ch: 3, sup: 1, ren: 6, note: 'Give 2 Bronze Axes to Nydine.' },
      { ch: 4, sup: 2, ren: 5, note: 'Give 2 Bronze Axes to Nydine.' },
      { ch: 5, sup: 3, ren: 5, note: 'Give 3 Iron Axes to Nydine.' },
      { ch: 4, sup: 3, ren: 10, note: 'Give 3 Iron Axes to Nydine.' }
    ]
  },
  {
    name: 'Benditz',
    img: 'benditz.webp',
    routes: [
      { ch: 6, sup: 3, ren: 9 },
      { ch: 5, sup: 2, ren: 7 },
      { ch: 6, sup: 1, ren: 8 },
      { ch: 5, sup: 3, ren: 7 }
    ]
  },
  {
    name: 'Alexandra',
    img: 'alexandra.webp',
    routes: [
      { ch: 7, sup: 2, ren: 7 },
      { ch: 7, sup: 3, ren: 8 },
      { ch: 8, sup: 1, ren: 6 },
      { ch: 7, sup: 3, ren: 10 }
    ]
  },
  {
    name: 'Yang Jie',
    img: 'yang-jie.webp',
    routes: [
      { ch: 3, sup: 2, ren: 3, note: 'Answer Yang Jie’s 3 Questions Correctly.' },
      { ch: 4, sup: 1, ren: 2 },
      { ch: 5, sup: 3, ren: 9, note: 'Answer Yang Jie’s 3 Questions Correctly.' },
      { ch: 4, sup: 3, ren: 8, note: 'Answer Yang Jie’s 3 Questions Correctly.' }
    ]
  },
  {
    name: 'Noctula',
    img: 'noctula.webp',
    routes: [
      { ch: 3, sup: 1, ren: 4 },
      { ch: 4, sup: 1, ren: 6 },
      { ch: 5, sup: 1, ren: 3 },
      { ch: 4, sup: 3, ren: 8 }
    ]
  },
  {
    name: 'Sofia',
    img: 'sofia.webp',
    routes: [
      { ch: 3, sup: 3, ren: 9 },
      { ch: 4, sup: 3, ren: 9 },
      { ch: 5, sup: 1, ren: 2 },
      { ch: 4, sup: 3, ren: 7 }
    ]
  },
  {
    name: 'Peppe',
    img: 'peppe.webp',
    routes: [
      { ch: 3, sup: 1, ren: 9, note: "Clear Bertrand's Paralogue." },
      { ch: 4, sup: 3, ren: 8, note: "Clear Bertrand's Paralogue." },
      { ch: 5, sup: 2, ren: 7, note: "Clear Bertrand's Paralogue." },
      null
    ]
  },
  {
    name: 'Seteth',
    img: 'seteth.webp',
    routes: [
      { ch: 3, sup: 3, ren: 6, note: "Complete Seteth's Request." },
      null,
      { ch: 5, sup: 3, ren: 6, note: "Complete Seteth's Request." },
      { ch: 4, sup: 3, ren: 10, note: "Complete Seteth's Request." }
    ]
  },
  {
    name: 'Loretta',
    img: 'loretta.webp',
    routes: [
      { ch: 3, sup: 3, ren: 7, note: 'Give 3 Iron Swords to Loretta.' },
      { ch: 4, sup: 3, ren: 9, note: 'Give 3 Iron Swords to Loretta.' },
      { ch: 5, sup: 3, ren: 5, note: 'Give 3 Iron Swords to Loretta.' },
      { ch: 4, sup: 3, ren: 5, note: 'Give 3 Iron Swords to Loretta.' }
    ]
  },
  {
    name: 'Jester',
    img: 'jester.webp',
    routes: [
      { ch: 4, sup: 3, ren: 10, note: "Complete Jester's Three Combat Quests." },
      { ch: 4, sup: 3, ren: 6, note: "Complete Jester's Three Combat Quests." },
      { ch: 5, sup: 3, ren: 9, note: "Complete Jester's Three Combat Quests." },
      { ch: 4, sup: 3, ren: 10, note: "Complete Jester's Three Combat Quests." }
    ]
  },
  {
    name: 'Goliath',
    img: 'goliath.webp',
    routes: [
      { ch: 4, sup: 3, ren: 7, note: "Give 3 Giants' Meat to Goliath." },
      { ch: 4, sup: 3, ren: 6, note: "Give 3 Giants' Meat to Goliath." },
      { ch: 5, sup: 3, ren: 9, note: "Give 3 Giants' Meat to Goliath." },
      { ch: 4, sup: 3, ren: 10, note: "Give 3 Giants' Meat to Goliath." }
    ]
  },
  {
    name: 'Ludia',
    img: 'ludia.webp',
    routes: [
      {
        ch: 4,
        sup: 3,
        ren: 9,
        note: 'Gather information at Callianeira Port and report back to Ludia'
      },
      {
        ch: 4,
        sup: 3,
        ren: 9,
        note: 'Gather information at Callianeira Port and report back to Ludia'
      },
      {
        ch: 5,
        sup: 3,
        ren: 7,
        note: 'Gather information at Callianeira Port and report back to Ludia'
      },
      {
        ch: 4,
        sup: 3,
        ren: 7,
        note: 'Gather information at Callianeira Port and report back to Ludia'
      }
    ]
  },
  {
    name: 'Dadao',
    img: 'dadao.webp',
    routes: [
      { ch: 5, sup: 3, ren: 7, note: 'Give 2 Kothar Gar to Dadao.' },
      { ch: 4, sup: 3, ren: 10, note: 'Give 2 Kothar Gar to Dadao.' },
      { ch: 5, sup: 2, ren: 5, note: 'Give 2 Kothar Gar to Dadao.' },
      { ch: 4, sup: 2, ren: 5, note: 'Give 2 Kothar Gar to Dadao.' }
    ]
  },
  {
    name: 'Fianna',
    img: 'fianna.webp',
    routes: [
      { ch: 4, sup: 3, ren: 8, note: 'Give 3000 Gold to Fianna.' },
      { ch: 4, sup: 3, ren: 7, note: 'Give 3000 Gold to Fianna.' },
      { ch: 5, sup: 3, ren: 9, note: 'Give 3000 Gold to Fianna.' },
      { ch: 5, sup: 3, ren: 5, note: 'Give 3000 Gold to Fianna.' }
    ]
  },
  {
    name: 'Halvin',
    img: 'halvin.webp',
    routes: [
      { ch: 5, sup: 3, ren: 5, note: 'Give 10 Dates (Material) to Halvin.' },
      { ch: 4, sup: 3, ren: 9, note: 'Give 10 Dates (Material) to Halvin.' },
      { ch: 5, sup: 3, ren: 7, note: 'Give 10 Dates (Material) to Halvin.' },
      { ch: 4, sup: 3, ren: 7, note: 'Give 10 Dates (Material) to Halvin.' }
    ]
  },
  {
    name: 'Zarcone',
    img: 'zarcone.webp',
    routes: [
      { ch: 5, sup: 3, ren: 8, note: 'Refuse to pay thrice then pay Zarcone 10 Gold.' },
      { ch: 4, sup: 3, ren: 7, note: 'Refuse to pay thrice then pay Zarcone 10 Gold.' },
      { ch: 5, sup: 1, ren: 4, note: 'Refuse to pay thrice then pay Zarcone 10 Gold.' },
      { ch: 4, sup: 2, ren: 5, note: 'Refuse to pay thrice then pay Zarcone 10 Gold.' }
    ]
  },
  {
    name: 'Majide',
    img: 'majide.webp',
    routes: [
      { ch: 5, sup: 2, ren: 5, note: 'Admit That You Need Majide Three Times.' },
      { ch: 4, sup: 3, ren: 8, note: 'Admit That You Need Majide Three Times.' },
      { ch: 5, sup: 3, ren: 8, note: 'Admit That You Need Majide Three Times.' },
      { ch: 4, sup: 3, ren: 9, note: 'Admit That You Need Majide Three Times.' }
    ]
  },
  {
    name: 'Kiroc',
    img: 'kiroc.webp',
    routes: [
      { ch: 6, sup: 3, ren: 8, note: 'Give 8 Pure Water to Kiroc.' },
      { ch: 6, sup: 1, ren: 4, note: 'Give 3 Pure Water to Kiroc.' },
      { ch: 7, sup: 3, ren: 10, note: 'Give 8 Pure Water to Kiroc.' },
      { ch: 5, sup: 1, ren: 4, note: 'Give 3 Pure Water to Kiroc.' }
    ]
  },
  {
    name: 'Jasmine',
    img: 'jasmine.webp',
    routes: [
      { ch: 6, sup: 1, ren: 8, note: 'Give 2000 Gold to Jasmine.' },
      { ch: 6, sup: 3, ren: 9, note: 'Give 5000 Gold to Jasmine.' },
      { ch: 7, sup: 3, ren: 8, note: 'Give 5000 Gold to Jasmine.' },
      { ch: 6, sup: 2, ren: 4, note: 'Give 500 Gold to Jasmine.' }
    ]
  },
  {
    name: 'Nuzzuo',
    img: 'nuzzuo.webp',
    routes: [
      { ch: 6, sup: 2, ren: 6, note: 'Give 3 Iron Bows to Nuzzuo.' },
      { ch: 8, sup: 1, ren: 9, note: 'Give 2 Iron Bows to Nuzzuo.' },
      { ch: 9, sup: 1, ren: 6, note: 'Give 3 Iron Bows to Nuzzuo.' },
      { ch: 8, sup: 3, ren: 9, note: 'Give 3 Iron Bows to Nuzzuo.' }
    ]
  },
  {
    name: 'Inyoni',
    img: 'inyoni.webp',
    routes: [
      { ch: 8, sup: 3, ren: 8, note: 'Give 6000 Gold to Inyoni.' },
      { ch: 8, sup: 3, ren: 8, note: 'Give 6000 Gold to Inyoni.' },
      { ch: 9, sup: 1, ren: 9, note: 'Give 4000 Gold to Inyoni.' },
      { ch: 9, sup: 1, ren: 7, note: 'Give 3000 Gold to Inyoni.' }
    ]
  }
]
