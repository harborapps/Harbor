export type MapKind = 'strip' | 'downtown' | 'desert'
export interface MapCfg {
  id: string; name: string; blurb: string; kind: MapKind
  nx: number; nz: number; bx: number; bz: number; roadW: number
  mainI: number; mainW: number; seed: number
  traffic: number; peds: number
}
export const MAPS: MapCfg[] = [
  { id: 'strip', name: 'The Strip', blurb: 'Mega casinos, valets with bad judgment, and one very long boulevard.', kind: 'strip', nx: 8, nz: 12, bx: 92, bz: 84, roadW: 16, mainI: 4, mainW: 32, seed: 77, traffic: 34, peds: 92 },
  { id: 'downtown', name: 'Old Downtown', blurb: 'Tight blocks, cheap motels, the Glow Tunnel. Everybody wants your lunch.', kind: 'downtown', nx: 11, nz: 11, bx: 64, bz: 60, roadW: 16, mainI: 5, mainW: 24, seed: 21, traffic: 30, peds: 104 },
  { id: 'desert', name: 'Desert Edge', blurb: 'Sunset suburbs, long roads, dust storms, and people who dig holes at night.', kind: 'desert', nx: 8, nz: 8, bx: 128, bz: 116, roadW: 16, mainI: 4, mainW: 28, seed: 9, traffic: 26, peds: 52 },
]
export interface Food { name: string; spill: number; crush: number; cool: number }
export interface Restaurant { name: string; color: string; foods: Food[] }
export const RESTAURANTS: Restaurant[] = [
  { name: 'SLICE OF VICE', color: '#ff4a3d', foods: [{ name: 'XL pepperoni pizza', spill: 0.3, crush: 1.2, cool: 1 }, { name: 'Six pizzas and a grudge', spill: 0.5, crush: 1.4, cool: 0.9 }] },
  { name: 'TACO FELONY', color: '#ffb02e', foods: [{ name: 'Dozen street tacos', spill: 0.8, crush: 1, cool: 1.1 }, { name: 'Burrito the size of a toddler', spill: 0.3, crush: 0.8, cool: 0.8 }] },
  { name: 'LUCKY NOODLE', color: '#ff3d9a', foods: [{ name: 'Four bowls of hot ramen', spill: 1.7, crush: 0.7, cool: 1.1 }] },
  { name: 'SUSHI ROULETTE', color: '#35e0ff', foods: [{ name: 'Mystery sushi platter', spill: 0.6, crush: 1.3, cool: 1.3 }] },
  { name: 'BAIL BOND BURGERS', color: '#ff7a1f', foods: [{ name: '40 burgers, no questions', spill: 0.4, crush: 1, cool: 1 }, { name: 'Burger, fries and a shake', spill: 1.2, crush: 0.9, cool: 1.1 }] },
  { name: 'CLUCK OF THE DRAW', color: '#ffe14a', foods: [{ name: 'Bucket of fried chicken', spill: 0.3, crush: 0.7, cool: 0.9 }] },
  { name: 'HOLY CANNOLI', color: '#9dff6a', foods: [{ name: 'Three-tier wedding cake', spill: 1.6, crush: 1.8, cool: 0.4 }] },
  { name: 'BEAN THERE, STOLE THAT', color: '#c99bff', foods: [{ name: 'Eleven iced lattes', spill: 2, crush: 0.7, cool: 0.8 }] },
  { name: 'THE LAST SUPPERETTE', color: '#ff5a5a', foods: [{ name: 'Steak dinner for one', spill: 0.7, crush: 0.8, cool: 1.2 }] },
  { name: 'SOUP OR ELSE', color: '#5affc3', foods: [{ name: 'A gallon of chowder', spill: 2.1, crush: 0.6, cool: 0.9 }] },
]
export interface Customer { who: string; note: string; good: string; bad: string; pay: number; tight: number; heat?: number }
export const CUSTOMERS: Customer[] = [
  { who: 'Bachelor party, room 1904', note: 'We lost Kevin. Bring food. Also Kevin.', good: 'You are the groom now.', bad: 'Kevin would have been faster.', pay: 1, tight: 1 },
  { who: 'Sal "No Cheese" Moretti', note: 'If there is cheese, we both have a problem.', good: 'You did right by the family, kid.', bad: 'I know what car you drive. Today, anyway.', pay: 1.7, tight: 0.92 },
  { who: 'An Elvis. One of many.', note: 'Leave it with the other Elvis.', good: 'Thank you. Thank you very much.', bad: 'I am all shook up, and so is this food.', pay: 1, tight: 1.05 },
  { who: 'Night-shift nurse', note: 'Fourteen hours in. Please hurry.', good: 'You just saved my shift. Bless you.', bad: 'I have seen better things in the ER.', pay: 1, tight: 1 },
  { who: 'A man in a parked van', note: 'Knock twice. Do not look in the van.', good: 'You saw nothing. Here is extra for the nothing.', bad: 'You were late. The van is upset.', pay: 1.8, tight: 0.95, heat: 1 },
  { who: 'High roller, down $80K', note: 'This meal is my comeback.', good: 'I feel lucky again. That is probably bad.', bad: 'Even my dinner lost.', pay: 1.5, tight: 0.9 },
  { who: 'Wedding chapel, couple #41', note: 'They have known each other for ninety minutes.', good: 'The marriage lasted almost as long as the food.', bad: 'She left. He is eating it on the floor.', pay: 1.2, tight: 0.92 },
  { who: 'Detective Ruiz', note: 'Stakeout. Do not wave at me.', good: 'I am going to pretend I did not see that car.', bad: 'I am adding this to your file.', pay: 1.3, tight: 1 },
  { who: 'Poker table 9', note: 'Nobody leaves until the food comes. Nobody.', good: 'Everyone is allowed to go home now.', bad: 'We had to bet the napkins.', pay: 1.5, tight: 0.92 },
  { who: 'Retired magician', note: 'I could make it appear, but my back hurts.', good: 'And for my next trick: a tip!', bad: 'You made the hot part vanish.', pay: 1, tight: 1.05 },
  { who: 'Unmarked warehouse', note: 'It is only food. Stop asking if it is only food.', good: 'Nice work. Forget the address.', bad: 'The boss tasted it. The boss was quiet.', pay: 2, tight: 0.9, heat: 2 },
  { who: 'Family of nine from Ohio', note: 'We were told this place was family friendly.', good: 'Finally! Something normal happened!', bad: 'Dad is writing a letter.', pay: 1, tight: 1.1 },
]
export const ROOF_CUSTOMERS: Customer[] = [
  { who: 'Rooftop pool party', note: 'No elevator. Find a helicopter.', good: 'HE CAME FROM THE SKY!', bad: 'The DJ is making fun of you.', pay: 2.6, tight: 1.35 },
  { who: 'Penthouse, name withheld', note: 'My lawyers say I may not leave the roof.', good: 'Discreet. Loud, but discreet.', bad: 'I have fired people for less.', pay: 3, tight: 1.25 },
]
export const CLUB_CUSTOMERS: Customer[] = [
  { who: 'The Velvet Cactus, backstage', note: 'Six dancers, one break, zero patience. Bring it to the bar.', good: 'You are our favorite person tonight.', bad: 'We danced on an empty stomach. In heels.', pay: 1.7, tight: 1.05 },
  { who: 'DJ at the Velvet Cactus', note: 'Cannot leave the booth. Ask at the bar.', good: 'This next one goes out to the food guy!', bad: 'I am playing polka until you apologize.', pay: 1.5, tight: 1.05 },
  { who: 'VIP room 3, Velvet Cactus', note: 'Leave it at the bar. Do NOT knock.', good: 'We worked up quite an appetite. Thanks.', bad: 'You knocked. Why did you knock?', pay: 2, tight: 1 },
]
export const THIEVES = [
  { who: 'Drunk tourist', lines: ['BUFFET\'S HERE!', 'Finders keepers, bro!'] },
  { who: 'Rival courier', lines: ['My order now!', 'Nice bag. Mine.'] },
  { who: 'Street hustler', lines: ['Now you see it...', 'Three-card lunch, baby!'] },
  { who: 'Desert drifter', lines: ['Desert provides!', 'Haven\'t eaten since Reno!'] },
  { who: 'Broke gambler', lines: ['I bet it all! I need this!', 'Double or nothing!'] },
  { who: 'Off-duty mascot', lines: ['The suit makes me hungry!', 'Run, run, run!'] },
]
export const YELLS = {
  carjack: ['My lease!', 'That\'s a rental!', 'I just washed it!', 'HEY! HEY!', 'My mother is in the— never mind.'],
  bump: ['Watch it!', 'I\'m walking here!', 'My knee! My good knee!', 'I\'m suing somebody!'],
  rage: ['You\'re DEAD, delivery boy!', 'I have road rage AND insurance!', 'Come back here!'],
  brawl: ['You want some?', 'I took one karate class!', 'Say that again!'],
  drunk: ['Is this the pool?', 'I\'m up forty dollars!', 'Taxi! ...You\'re not a taxi.', 'WOOOOO!'],
  nice: ['Hey, it is you! You are the good one!', 'You brought my mother soup. She talks about you.', 'Best delivery in town, right here!', 'You need anything? Directions? A kidney?', 'Good to see you, friend!', 'My kid wants to be you. We are talking to him.'],
  nicecat: ['Hey! Can I pet him?', 'Who is a big scary baby? YOU are!', 'He looks so well fed! ...He IS well fed, right?', 'Aw, he remembered me!', 'If he is with you, he is fine by me.'],
  wave: ['Hey! Looking good!', 'Honk honk, friend!', 'There goes a good one!'],
  sorry: ['Oh! Sorry, my fault!', 'No, no, you go ahead!', 'You can bump into me any time!'],
  cop: ['Stop right there!', 'Drop the noodles!', 'Pull over!'],
}
export const ADS: [string, string, string][] = [
  ['INJURED?', 'CALL GARY. HE IS ALSO INJURED.', '#ffd23d'], ['LOOSE SLOTS', 'TIGHT PARKING', '#ff3d8b'],
  ['MARRY NOW', 'THINK LATER', '#ff7bd0'], ['ELVIS x 40', 'ONE STAGE. NO PLAN.', '#4ad9ff'],
  ['ALL YOU CAN EAT', 'SOME YOU SHOULDN\'T', '#ffa13d'], ['BAIL IN 9 MIN', 'OR THE 10TH IS FREE', '#8cff5a'],
  ['MAGIC MURRAY', 'NOW WITH BOTH HANDS', '#c08cff'], ['DESERT STORAGE', 'WE DON\'T ASK', '#ffcf7a'],
]
export const SHOPS = ['PAWN & ORDER', 'CASH 4 REGRETS', 'QUIK WED', 'LIQUOR-ISH', 'TATTOO REMORSE', 'SMOKE ZONE', 'BAD DECISIONS BAR', '24HR TUXEDO', 'DISCOUNT MAGIC', 'LUCKY LAUNDRY', 'NAILS & BAILS', 'MOTEL 5½', 'VAPE ESCAPE', 'GOLD-ISH JEWELRY']
export const CASINOS = ['THE SPLAT', 'SEIZERS PALACE', 'CIRCUS CIRCUITS', 'THE GARAGE', 'OMG GRAND', 'BELLAGI-NO', 'THE FLAMIN-GOAT', 'THE STINK', 'WYNN OR LOSE', 'THE FLUXOR']
export const UPGRADES = [
  { id: 'bag', name: 'Insulated bag', desc: 'Food cools 18% slower per level', cost: [150, 400, 900] },
  { id: 'holder', name: 'Cup holders', desc: 'Spills and crushing cut 20% per level', cost: [150, 400, 900] },
  { id: 'shoes', name: 'Running shoes', desc: 'Sprint 10% faster per level', cost: [120, 300, 700] },
  { id: 'lawyer', name: 'Gary the lawyer', desc: 'Fines cut 25% per level', cost: [200, 500, 1000] },
] as const
