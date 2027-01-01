import { clientOf } from './heists'
import type { Game } from './game'
import { JOBS, STORY } from './missions'

/** The phone in your pocket: who is texting, what they want, and how it all ends. */
const CH: [string, string][][] = [
  [['Mr. Valentine', 'You are Ray\'s family. Ray owed me $1,000,000. Ray is no longer in a position to pay. Congratulations on your inheritance.'], ['Mr. Valentine', 'You drive food. Bring me lunch. We will see if you are useful or decorative.']],
  [['Mr. Valentine', 'The steak was adequate. You may keep your knees.'], ['Nadine, his fixer', 'I handle the things he does not want to hear about. I have a box. You have a car. Let us not make this a conversation.']],
  [['Nadine, his fixer', 'The box arrived. He wants to know why it was humming your ringtone.'], ["Honest-ish Al's", 'Valentine says you are cheap and fearless. I need a car back. The owner may object. Loudly.']],
  [["Honest-ish Al's", 'He is still in my office. He will not leave. He is eating my lunch now.'], ["Valentine's son-in-law", 'hey man. do you know where my groomsmen are. do you know where I am']],
  [["Valentine's son-in-law", 'you saved my life. literally. he had a shovel in the coat room'], ['Holy Cannoli', 'We made the cake. Our last driver quit when he heard whose wedding it is. He quit by moving.']],
  [['Mr. Valentine', 'My daughter was happy tonight. I had forgotten what that costs. Speaking of which.'], ['Nadine, his fixer', 'You are promoted. It is time to steal from people who steal. Bring friends you can afford to lose.']],
  [['Nadine, his fixer', 'He counted it twice and smiled. I have worked here nineteen years. I did not know he could do that.'], ['Magic Murray (retired)', 'Nadine gave me your number. Do you like cats? Large ones? Are your shots current?']],
  [['Magic Murray (retired)', 'Denise is home. She has eaten my couch. I have never been happier.'], ['Nadine, his fixer', 'Last job before he decides about you. It involves a plane. The pilot retired. Suddenly.']],
  [['Nadine, his fixer', 'I should not tell you this. He never lets anyone finish paying. Ray had paid back $900,000.'], ['Detective Ruiz', 'We should talk. You are either about to be rich, free, or a chalk outline. Check your jobs. Pick carefully.']],
]
export const ENDINGS: Record<string, { name: string; text: string[] }> = {
  throne: { name: 'The Chair', text: ['Mr. Valentine left by the service elevator, in two trips.', 'Nadine poured you his coffee. She did not say congratulations. She said, “He takes it black. You take it black now.”', 'There is a list in the top drawer. Everyone who owes. Everyone who is late. On the last page, in your uncle\'s handwriting: “Do not sit in the chair, kid.”', 'You are already sitting in it. It is very comfortable.'] },
  clean: { name: 'Paid in Full', text: ['He shook your hand. His was warm, which surprised you both.', 'Detective Ruiz was waiting across the street with eleven cars and a warrant. It turns out a man who has never been paid in full has never had to explain that much cash.', 'You gave your statement, then your notice. Then your phone buzzed. Two tacos, 0.8 miles, no tip.', 'You took it. Somebody has to eat.'] },
  hit: { name: 'The Soup', text: ['Mr. Valentine ordered the minestrone. He sent it back once. He should have sent it back twice.', 'The papers called it natural causes. Nothing about the last forty years of his life was natural, so nobody argued.', 'Your tab was in his head, and his head is no longer taking calls. You owe him nothing.', 'You do still owe the man who made the soup.'] },
  run: { name: 'Last Flight Out', text: ['From up here the Strip looks like a jewelry box somebody kicked over.', 'They will say you are in the desert, next to Ray. Valentine will say it loudest, because the other story is that you got away.', 'You land in a town with one road, one diner, and one sign in the window: DELIVERY DRIVER WANTED.', 'You sit in the lot for an hour. Then you go in and ask about the tips.'] },
}
export class Phone {
  constructor(public g: Game) {}
  text(w: string, t: string) { const S = this.g.save; S.texts = [...S.texts, { w, t, n: true }].slice(-40); this.g.snd.phone(); this.badge() }
  get unread() { return this.g.save.texts.filter(t => t.n).length }
  badge() { const n = this.unread, e = this.g.el.phoneN; if (e) { e.textContent = n ? String(n) : ''; e.dataset.on = n ? '1' : '' } }
  read() { const S = this.g.save; if (!this.unread) return; S.texts = S.texts.map(t => ({ ...t, n: false })); this.badge(); this.g.persist() }
  open(tab = '') { const g = this.g; if (g.panel || g.state !== 'play' || g.fade > 0) return; if (g.crime.arr || g.crime.stand) { g.toast('Not a good time to check your phone.', 2); return } g.openPanel({ k: 'phone', x: 0, z: 0, r: 0, name: 'Phone', price: 0, tab }) }
  /** Sends whatever this chapter has to say, once. */
  story() { const S = this.g.save, k = 'ch' + S.story.ch; if (S.sent.includes(k) || !CH[S.story.ch]) return; S.sent = [...S.sent, k]; for (const [w, t] of CH[S.story.ch]) this.text(w, t); const j = STORY[S.story.ch]; this.g.toast(j ? `New text. ${j.who} has a job for you.` : 'New text. It is time to settle the tab.', 5) }
  private t = 4
  tick(dt: number) {
    const g = this.g, S = g.save; if ((this.t -= dt) > 0) return; this.t = 5; if (S.done >= 1 && !g.mis.on && !g.panel) this.story(); if (g.mis.on) return
    const n0 = Math.floor(Math.random() * JOBS.length); for (const j of [...JOBS.slice(n0), ...JOBS.slice(0, n0)]) { if (j.hidden || j.mob || j.story !== undefined || S.sent.includes(j.id) || j.lock?.(g) || (j.strip && g.map.id !== 'strip') || (j.grp && (g.mis.why(j) || j.grp === 'track'))) continue; if (Math.random() < (j.grp ? 0.055 : 0.09)) { S.sent = [...S.sent, j.id]; this.text(clientOf(g, j)?.who || j.who, clientOf(g, j)?.pitch || j.pitch); g.toast(`New text from ${j.who}.`, 4) } return }
  }
  /** Money toward the tab. */
  pay(n: number) { const S = this.g.save, k = Math.min(n, S.cash, S.story.debt); if (k <= 0) return; S.cash -= k; S.story = { ...S.story, debt: S.story.debt - k }; this.g.snd.cash(); this.g.persist() }
  ending(id: string) {
    const g = this.g, S = g.save; S.story = { ...S.story, ch: 9, debt: 0, ends: S.story.ends.includes(id) ? S.story.ends : [...S.story.ends, id] }
    if (id === 'throne') { if (!S.fits.includes('boss')) S.fits = [...S.fits, 'boss']; if (S.biz.splat === undefined) S.biz = { ...S.biz, splat: 0 } } if (id === 'clean') g.crime.karma(25, 'did the right thing'); g.persist(); g.openPanel({ k: 'end', x: 0, z: 0, r: 0, name: ENDINGS[id].name, price: 0, tab: id }); g.autosave()
  }
}
