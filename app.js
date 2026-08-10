// ---------- MAJOR ARCANA (22 cards) ----------
const MAJOR_ARCANA = [
  { name: 'The Fool', symbol: '🃏', upright: 'New beginnings, spontaneity, innocence, faith in the journey ahead.', reversed: 'Recklessness, naivety, hesitation, poor judgment.' },
  { name: 'The Magician', symbol: '🎩', upright: 'Manifestation, resourcefulness, willpower, inspired action.', reversed: 'Manipulation, poor planning, untapped talent.' },
  { name: 'The High Priestess', symbol: '🌙', upright: 'Intuition, mystery, the subconscious, inner knowing.', reversed: 'Secrets withheld, disconnection from intuition.' },
  { name: 'The Empress', symbol: '👑', upright: 'Abundance, nurturing, fertility, connection to nature.', reversed: 'Creative block, over-dependence, neglect.' },
  { name: 'The Emperor', symbol: '🏛️', upright: 'Authority, structure, stability, a solid foundation.', reversed: 'Rigidity, domination, lack of discipline.' },
  { name: 'The Hierophant', symbol: '⛪', upright: 'Tradition, shared belief, institutions, guidance.', reversed: 'Breaking convention, rebellion, questioning norms.' },
  { name: 'The Lovers', symbol: '💞', upright: 'Partnership, deep connection, aligned values, choice.', reversed: 'Disharmony, imbalance, misaligned values.' },
  { name: 'The Chariot', symbol: '🏇', upright: 'Willpower, determination, victory through focus.', reversed: 'Lack of direction, aggression, losing control.' },
  { name: 'Strength', symbol: '🦁', upright: 'Courage, patience, compassion, quiet inner strength.', reversed: 'Self-doubt, insecurity, feeling powerless.' },
  { name: 'The Hermit', symbol: '🕯️', upright: 'Introspection, solitude, seeking inner guidance.', reversed: 'Isolation, withdrawal, loneliness.' },
  { name: 'Wheel of Fortune', symbol: '🎡', upright: 'Change, cycles, fate, a turning point.', reversed: 'Resistance to change, bad timing, feeling stuck.' },
  { name: 'Justice', symbol: '⚖️', upright: 'Fairness, truth, accountability, cause and effect.', reversed: 'Unfairness, dishonesty, avoiding responsibility.' },
  { name: 'The Hanged Man', symbol: '🙃', upright: 'Surrender, a new perspective, pausing to let go.', reversed: 'Stalling, resistance, needless sacrifice.' },
  { name: 'Death', symbol: '💀', upright: 'Endings, transformation, release, a new chapter.', reversed: 'Resistance to change, stagnation, fear of letting go.' },
  { name: 'Temperance', symbol: '⚗️', upright: 'Balance, moderation, patience, finding the middle path.', reversed: 'Imbalance, excess, lack of harmony.' },
  { name: 'The Devil', symbol: '😈', upright: 'Bondage, attachment, materialism, the shadow self.', reversed: 'Releasing limiting beliefs, reclaiming your power.' },
  { name: 'The Tower', symbol: '🗼', upright: 'Sudden upheaval, revelation, a necessary awakening.', reversed: 'Avoiding disaster, delayed change, fear of collapse.' },
  { name: 'The Star', symbol: '⭐', upright: 'Hope, renewal, faith, quiet inspiration.', reversed: 'Despair, disconnection, lost faith.' },
  { name: 'The Moon', symbol: '🌕', upright: 'Illusion, intuition, the subconscious, uncertainty.', reversed: 'Releasing fear, confusion clearing, repressed emotion surfacing.' },
  { name: 'The Sun', symbol: '☀️', upright: 'Joy, vitality, success, warmth and clarity.', reversed: 'Temporary sadness, clouded optimism, low energy.' },
  { name: 'Judgement', symbol: '📯', upright: 'Reflection, reckoning, awakening, rebirth.', reversed: 'Self-doubt, ignoring an inner call, harsh self-judgment.' },
  { name: 'The World', symbol: '🌍', upright: 'Completion, integration, accomplishment, wholeness.', reversed: 'Incompletion, delays, an unclosed chapter.' },
];

// ---------- MINOR ARCANA (56 cards, generated from suits x ranks) ----------
const SUITS = [
  { name: 'Wands', symbol: '🔥', theme: 'passion, action, and creativity' },
  { name: 'Cups', symbol: '💧', theme: 'emotion, love, and intuition' },
  { name: 'Swords', symbol: '⚔️', theme: 'thought, conflict, and truth' },
  { name: 'Pentacles', symbol: '🪙', theme: 'work, money, and the material world' },
];

const RANKS = [
  { name: 'Ace', upright: 'a new beginning', reversed: 'a missed or delayed opportunity' },
  { name: 'Two', upright: 'a choice or a new partnership', reversed: 'indecision or imbalance' },
  { name: 'Three', upright: 'growth through collaboration', reversed: 'delays or misalignment' },
  { name: 'Four', upright: 'stability and a pause to reflect', reversed: 'restlessness or stagnation' },
  { name: 'Five', upright: 'conflict, competition, or loss', reversed: 'easing tension, avoiding conflict' },
  { name: 'Six', upright: 'harmony, help, and moving forward', reversed: 'unresolved tension or an old imbalance' },
  { name: 'Seven', upright: 'perseverance under pressure', reversed: 'giving up too soon, feeling overwhelmed' },
  { name: 'Eight', upright: 'swift movement and progress', reversed: 'delays or feeling stuck' },
  { name: 'Nine', upright: 'resilience near the finish line', reversed: 'exhaustion, anxiety, self-doubt' },
  { name: 'Ten', upright: 'completion and culmination', reversed: 'a burden carried too long' },
  { name: 'Page', upright: 'curiosity and a new message', reversed: 'immaturity or unwelcome news' },
  { name: 'Knight', upright: 'action, pursuit, restless energy', reversed: 'recklessness or scattered effort' },
  { name: 'Queen', upright: 'nurturing mastery of this energy', reversed: 'insecurity or smothering' },
  { name: 'King', upright: 'confident command of this energy', reversed: 'control issues or rigidity' },
];

const MINOR_ARCANA = SUITS.flatMap((suit) =>
  RANKS.map((rank) => ({
    name: `${rank.name} of ${suit.name}`,
    symbol: suit.symbol,
    upright: `${rank.upright[0].toUpperCase()}${rank.upright.slice(1)}, in the realm of ${suit.theme}.`,
    reversed: `${rank.reversed[0].toUpperCase()}${rank.reversed.slice(1)}, in the realm of ${suit.theme}.`,
  }))
);

const FULL_DECK = [...MAJOR_ARCANA, ...MINOR_ARCANA]; // 78 cards

// ---------- SPREADS ----------
const SPREADS = {
  1: ['Your Card'],
  3: ['Past', 'Present', 'Future'],
  12: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

// ---------- LOGIC ----------
function shuffledDeck() {
  const deck = [...FULL_DECK];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }
  return deck
}

function drawSpread(count) {
  const deck = shuffledDeck()
  return deck.slice(0, count).map((card) => ({
    ...card,
    reversedDraw: Math.random() < 0.5,
  }))
}

// ---------- RENDERING ----------
const readingEl = document.getElementById('reading')
const resetBtn = document.getElementById('reset-btn')

function renderSpread(count) {
  const cards = drawSpread(count)
  const labels = SPREADS[count]
  readingEl.innerHTML = ''

  cards.forEach((card, i) => {
    const slot = document.createElement('div')
    slot.className = 'card-slot'

    const label = document.createElement('div')
    label.className = 'position-label'
    label.textContent = labels[i]
    slot.appendChild(label)

    const flipCard = document.createElement('div')
    flipCard.className = 'flip-card'

    const inner = document.createElement('div')
    inner.className = 'flip-card-inner'

    const front = document.createElement('div')
    front.className = 'flip-card-front'
    front.textContent = '✦'

    const back = document.createElement('div')
    back.className = 'flip-card-back'
    back.innerHTML = `
      <div class="card-symbol">${card.symbol}</div>
      <div class="card-name">${card.name}</div>
      <div class="card-orientation">${card.reversedDraw ? 'Reversed' : 'Upright'}</div>
      <div class="card-meaning">${card.reversedDraw ? card.reversed : card.upright}</div>
    `

    inner.appendChild(front)
    inner.appendChild(back)
    flipCard.appendChild(inner)
    flipCard.addEventListener('click', () => flipCard.classList.toggle('flipped'))

    slot.appendChild(flipCard)
    readingEl.appendChild(slot)
  })

  resetBtn.classList.remove('hidden')
}

document.querySelectorAll('.spread-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const count = Number(btn.dataset.spread)
    renderSpread(count)
    readingEl.scrollIntoView({ behavior: 'smooth' })
  })
})

resetBtn.addEventListener('click', () => {
  readingEl.innerHTML = ''
  resetBtn.classList.add('hidden')
  window.scrollTo({ top: 0, behavior: 'smooth' })
})
