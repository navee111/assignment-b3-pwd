/**
 * Initializes the MemoryGame instance with default properties and UI elements.
 */
export class MemoryGame {
  /**
   * Constructs a new MemoryGame instance and initializes its properties and UI elements.
   */
  constructor () {
    this.title = 'Memory Game'
    this.element = document.createElement('div')
    this.element.style.padding = '10px'
    this.element.innerHTML = `
      <h2 style="margin-top:0;">Memory Game</h2>
      <div style="margin-bottom:10px; display:flex; gap:20px; align-items:center;">
        <div>
          <label for="memory-size">Grid size: </label>
          <select id="memory-size" style="padding:4px 8px; border-radius:6px;">
            <option value="2x2">2x2</option>
            <option value="2x4">2x4</option>
            <option value="4x4" selected>4x4</option>
          </select>
        </div>
        <div class="memory-score" style="color:#3b82f6;">Score: 0</div>
        <div class="memory-timer" style="color:#3b82f6;">Time: 0s</div>
      </div>
      <div class="memory-status" style="margin-bottom:10px; color:#3b82f6;">Select grid size and click Start to begin!</div>
      <div class="memory-grid" style="display:grid; gap:10px; justify-content:center;"></div>
      <div style="margin-top:10px; display:flex; gap:10px; justify-content:center;">
        <button class="memory-start" style="padding:8px 16px; border-radius:8px; border:none; background:#10b981; color:white; font-weight:bold; cursor:pointer;">Start Game</button>
        <button class="memory-restart" style="padding:8px 16px; border-radius:8px; border:none; background:#3b82f6; color:white; font-weight:bold; cursor:pointer;">Restart Game</button>
      </div>
    `
    this.sizeSelect = this.element.querySelector('#memory-size')
    this.statusDiv = this.element.querySelector('.memory-status')
    this.gridDiv = this.element.querySelector('.memory-grid')
    this.restartBtn = this.element.querySelector('.memory-restart')
    this.startBtn = this.element.querySelector('.memory-start')
    this.scoreDiv = this.element.querySelector('.memory-score')
    this.timerDiv = this.element.querySelector('.memory-timer')

    this.sizeSelect.addEventListener('change', () => {
      this.statusDiv.textContent = 'Select grid size and click Start to begin!'
      this.gridDiv.innerHTML = ''
      this.score = 0
      this.timer = 0
      this.updateScore()
      this.updateTimer()
      if (this.timerInterval) {
        clearInterval(this.timerInterval)
        this.timerInterval = null
      }
    })

    this.startBtn.addEventListener('click', () => this.startGame())
    this.restartBtn.addEventListener('click', () => this.startGame())

    this.score = 0
    this.timer = 0
    this.timerInterval = null
    this.updateScore()
    this.updateTimer()
  }

  /**
   * Starts the memory game by initializing the game state, timer, and grid.
   */
  startGame () {
    // Reset game state
    this.score = 0
    this.timer = 0
    this.updateScore()
    this.updateTimer()

    // Clear existing timer
    if (this.timerInterval) {
      clearInterval(this.timerInterval)
    }

    // Start new timer
    this.timerInterval = setInterval(() => {
      this.timer++
      this.updateTimer()
    }, 1000)

    // Parse grid size from select value
    const [rows, cols] = this.sizeSelect.value.split('x').map(Number)
    this.gridSize = { rows, cols }

    this.cards = this.generateCards(this.gridSize)
    this.flipped = []
    this.matched = []
    this.statusDiv.textContent = 'Game started! Find all the matching pairs!'
    this.renderGrid()
  }

  /**
   * Generates a shuffled array of card objects based on the grid size.
   *
   * @param {object} size - The size of the grid with rows and columns.
   * @param {number} size.rows - The number of rows in the grid.
   * @param {number} size.cols - The number of columns in the grid.
   * @returns {Array} An array of card objects, each containing an id, emoji, and matched status.
   */
  generateCards (size) {
    // Calculate number of pairs
    const numCards = size.rows * size.cols
    const numPairs = numCards / 2
    // Use enough emojis
    const allEmojis = ['🍎', '🍌', '🍇', '🍉', '🍒', '🍋', '🍓', '🥝', '🍍', '🥥', '🍑', '🍊', '🍈', '🍐', '🥭', '🍏', '🥑', '🍅']
    const emojis = allEmojis.slice(0, numPairs)
    const pairs = [...emojis, ...emojis]
    // Shuffle
    for (let i = pairs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[pairs[i], pairs[j]] = [pairs[j], pairs[i]]
    }
    return pairs.map((emoji, i) => ({ id: i, emoji, matched: false }))
  }

  /**
   * Renders the memory game grid based on the current game state.
   */
  renderGrid () {
    this.gridDiv.innerHTML = ''
    this.gridDiv.style.gridTemplateColumns = `repeat(${this.gridSize.cols}, 1fr)`

    // Set card size based on grid size
    let cardSize, fontSize
    if (this.gridSize.rows === 2) {
      cardSize = 80
      fontSize = '2.2em'
    } else if (this.gridSize.rows === 4 && this.gridSize.cols === 4) {
      cardSize = 60
      fontSize = '2em'
    } else { // 4x6
      cardSize = 50
      fontSize = '1.5em'
    }

    this.cards.forEach((card, idx) => {
      const isFlipped = this.flipped.includes(idx) || card.matched
      const cardDiv = document.createElement('div')
      cardDiv.className = 'memory-card'
      cardDiv.style.width = cardSize + 'px'
      cardDiv.style.height = cardSize + 'px'
      cardDiv.style.display = 'flex'
      cardDiv.style.alignItems = 'center'
      cardDiv.style.justifyContent = 'center'
      cardDiv.style.fontSize = fontSize
      cardDiv.style.background = isFlipped ? '#fff' : '#3b82f6'
      cardDiv.style.color = isFlipped ? '#222' : '#fff'
      cardDiv.style.borderRadius = '10px'
      cardDiv.style.cursor = card.matched ? 'default' : 'pointer'
      cardDiv.style.boxShadow = '0 1px 4px rgba(0,0,0,0.08)'
      cardDiv.textContent = isFlipped ? card.emoji : '❓'
      if (!isFlipped && !card.matched) {
        cardDiv.addEventListener('click', () => this.flipCard(idx))
      }
      this.gridDiv.appendChild(cardDiv)
    })
  }

  /**
   * Flips a card at the specified index and checks for a match if two cards are flipped.
   *
   * @param {number} idx - The index of the card to flip.
   */
  flipCard (idx) {
    if (this.flipped.length === 2 || this.flipped.includes(idx) || this.cards[idx].matched) return
    this.flipped.push(idx)
    this.renderGrid()
    if (this.flipped.length === 2) {
      setTimeout(() => this.checkMatch(), 800)
    }
  }

  /**
   * Checks if the flipped cards match and updates the game state accordingly.
   */
  checkMatch () {
    const [i1, i2] = this.flipped
    if (this.cards[i1].emoji === this.cards[i2].emoji) {
      this.cards[i1].matched = true
      this.cards[i2].matched = true
      this.score += 10
      this.updateScore()
      this.statusDiv.textContent = 'Match! 🎉'
      setTimeout(() => { this.statusDiv.textContent = '' }, 700)
    } else {
      this.score = Math.max(0, this.score - 2) // Penalty for wrong matches
      this.updateScore()
    }
    this.flipped = []
    this.renderGrid()
    if (this.cards.every(card => card.matched)) {
      clearInterval(this.timerInterval)
      this.statusDiv.textContent = `Game Complete! 🏆 Final Score: ${this.score} (Time: ${this.timer}s)`
    }
  }

  /**
   * Updates the score display with the current score.
   */
  updateScore () {
    this.scoreDiv.textContent = `Score: ${this.score}`
  }

  /**
   * Updates the timer display with the current elapsed time.
   */
  updateTimer () {
    this.timerDiv.textContent = `Time: ${this.timer}s`
  }
}
