/** Everything the save file knows about jobs, property and the wider world. Kept free of 3D code so the menu can load it early. */
export interface Text { w: string; t: string; n: boolean }
export interface Extra {
  /** Life in town: Walt, clues, sold homes, searched drawers and the big unlock. */
  lf: { walt: number; bad: number; morgue: number; zong?: number; free?: Record<string, number>; /** Bumped when old saves need tidying. */ ver?: number; day?: number; /** Cans of store brand and Fancy Beast. */ tuna?: number; fancy?: number; /** Gray Cat is not seeing visitors until this day. */ gray?: number; paid?: number; joel?: number; joelmad?: number; grudge?: number; night?: number; lent?: number; races?: number; ink?: string[]; pad?: boolean; pillow?: number; pillows?: number; gizmo?: number; heist?: Record<string, number>; claims?: number; unlock: boolean; mad: boolean; ban: boolean; clues: string[]; sold: string[]; seen: Record<string, string>; dn: number }
  /** Jobs that need other jobs finished before a second try, and what went wrong. */
  wait: Record<string, number>; oops: Record<string, string>
  hit: { st: 0 | 1 | 2 | 3 | 4; t: number; owed: number; jobs: string[] }
  story: { ch: number; debt: number; ends: string[] }; jobs: Record<string, { s: number; best: number; n: number }>; texts: Text[]; sent: string[]
  time: number; homes: string[]; home: string; biz: Record<string, number>; fits: string[]; fit: string; chips: string[]; heist: number; prize: number
}
export const TAB = 1000000
export const blankExtra = (): Extra => ({ story: { ch: 0, debt: TAB, ends: [] }, jobs: {}, texts: [], sent: [], time: 21 * 60, homes: ['trailer'], home: 'trailer', lf: { walt: 0, bad: 0, morgue: 0, unlock: false, mad: false, ban: false, clues: [], sold: [], seen: {}, dn: 0, ver: 26, day: 1 }, wait: {}, oops: {}, biz: {}, fits: ['work'], fit: 'work', chips: [], heist: 0, prize: 0, hit: { st: 0, t: 0, owed: 0, jobs: [] } })
export const blankSave = () => ({ cash: 0, done: 0, stars: 0, best: 0, up: {}, karma: 0, loot: [], gender: '' as '' | 'm' | 'f', gold: { left: 0, gap: 3 }, cluck: {}, pets: [], cars: [], bags: {}, gem: 0, watch: true, mug: false, ...blankExtra() })

export interface HomeDef { id: string; name: string; price: number; desc: string; cars: number; pets: number; size: number }
export const HOMES: HomeDef[] = [
  { id: 'trailer', name: 'Your trailer', price: 0, desc: 'Uncle Ray left it to you. He also left the smell.', cars: 10, pets: 1, size: 0 },
  { id: 'motel', name: 'Room 6, Motel 5½', price: 0, desc: 'The chalk outline came with the room.', cars: 8, pets: 0, size: 0 },
  { id: 'studio', name: 'Studio over a pawn shop', price: 25000, desc: 'One window. The view is a wall. The wall has a window.', cars: 10, pets: 0, size: 1 },
  { id: 'house', name: 'House with a pool, north side', price: 175000, desc: 'The last owner left in a hurry, and in several bags.', cars: 14, pets: 2, size: 2 },
  { id: 'pent', name: 'The penthouse', price: 1000000, desc: 'Marble, glass, and a balcony people keep falling off of in court documents.', cars: 24, pets: 5, size: 3 },
  { id: 'estate', name: 'Gated estate, northwest', price: 8000000, desc: 'A fountain, a gate, a lawn you will never walk on. The neighbors do not wave.', cars: 60, pets: 10, size: 3 },
]
export interface Biz { id: string; name: string; price: number; rate: number; desc: string }
export const BIZ: Biz[] = [
  { id: 'truck', name: 'Food truck: Questionable Meats', price: 40000, rate: 500, desc: 'Delivery tips go up 10%. Do not ask about the meat.' },
  { id: 'pawn', name: 'Pawn shop: Second Hand, Third Owner', price: 150000, rate: 2000, desc: 'Your stolen jewelry sells for 25% more.' },
  { id: 'club', name: 'The Velvet Cactus', price: 600000, rate: 8000, desc: 'No cover charge, ever again. It is your bouncer now.' },
  { id: 'splat', name: 'The Splat Casino', price: 0, rate: 10000, desc: 'Yours, by a hostile takeover. Very hostile.' },
]
/** A till holds half an hour of takings before the staff start borrowing from it. */
export const TILL = 30
export interface Fit { id: string; name: string; price: number; desc: string; shirt: [number, number, number]; pants: [number, number, number]; shoe?: [number, number, number]; hat: number; hatc?: [number, number, number]; robe?: boolean; neck?: boolean; sleeve: boolean; earn?: string }
export const FITS: Fit[] = [
  { id: 'work', name: 'Delivery uniform', price: 0, desc: 'Red shirt, red cap, no dignity.', shirt: [0.9, 0.12, 0.05], pants: [0.05, 0.06, 0.09], hat: 1, hatc: [0.9, 0.12, 0.05], sleeve: false },
  { id: 'street', name: 'All black', price: 300, desc: 'For funerals, and for causing them.', shirt: [0.03, 0.03, 0.035], pants: [0.03, 0.03, 0.035], hat: 0, sleeve: true },
  { id: 'tux', name: 'Tuxedo', price: 1500, desc: 'Rented once. Never returned. Nobody came looking.', shirt: [0.02, 0.02, 0.03], pants: [0.02, 0.02, 0.03], hat: 0, sleeve: true, neck: true },
  { id: 'elvis', name: 'Elvis-ish jumpsuit', price: 2500, desc: 'For no reason at all.', shirt: [1.1, 1.08, 1], pants: [1.1, 1.08, 1], shoe: [0.9, 0.9, 0.9], hat: 0, sleeve: true, neck: true },
  { id: 'guard', name: 'Casino guard uniform', price: 5000, desc: 'Guards take more than twice as long to get suspicious. The last guard no longer needs it.', shirt: [0.05, 0.09, 0.2], pants: [0.03, 0.04, 0.07], hat: 1, hatc: [0.04, 0.06, 0.14], sleeve: true },
  { id: 'worker', name: 'Worker uniform', price: 0, desc: 'A bright vest and a hard hat. Nobody has ever stopped a person in a hard hat. Parked forklifts will not get you in trouble.', shirt: [1.15, 0.36, 0.02], pants: [0.1, 0.14, 0.24], shoe: [0.3, 0.18, 0.08], hat: 1, hatc: [1.1, 0.75, 0.05], sleeve: false, earn: 'Finish Employee of the Month' },
  { id: 'robe', name: "Morty's spare robe", price: 0, desc: 'It smells like mustard and spite.', shirt: [0.72, 0.42, 0.03], pants: [0.72, 0.42, 0.03], shoe: [0.95, 0.4, 0.6], hat: 3, robe: true, sleeve: true, earn: "Finish Morty's Revenge" },
  { id: 'boss', name: "Mr. Valentine's white suit", price: 0, desc: 'Dry cleaned twice. It needed it.', shirt: [1, 0.98, 0.94], pants: [1, 0.98, 0.94], shoe: [0.5, 0.02, 0.03], hat: 2, hatc: [1, 0.98, 0.94], neck: true, sleeve: true, earn: 'Take his casino' },
  { id: 'chip', name: 'Suit of gold chips', price: 0, desc: 'Fifty lost chips, sewn together. It weighs ninety pounds.', shirt: [1.5, 0.95, 0.12], pants: [1.5, 0.95, 0.12], shoe: [1.2, 0.7, 0.1], hat: 2, hatc: [1.5, 0.95, 0.12], neck: true, sleeve: true, earn: 'Find all 50 lost chips' },
]
export const CHIPS: Record<string, number> = { strip: 20, downtown: 16, desert: 14 }, ALLCHIPS = 50
export const clock = (m: number) => { const h = Math.floor(m / 60) % 24, q = Math.floor(m % 60); return `${h % 12 || 12}:${String(q).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}` }
/** Dark enough for the kind of work that wants the dark. */
export const isNight = (m: number) => m >= 19 * 60 || m < 6 * 60
