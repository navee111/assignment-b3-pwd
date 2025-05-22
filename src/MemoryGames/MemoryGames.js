import { Card } from './Card.js'

/**
 * Displays a message when the game is completed and allows for further actions.
 */
export class MemoryGame {
  /**
   * Initializes the MemoryGame instance and sets up the game board.
   */
  constructor () {
    this.element = document.createElement('div')
    this.element.classList.add('memory-game')
    this.element.style.display = 'grid'
    this.element.style.gridTemplateColumns = 'repeat(4, 1fr)'
    this.element.style.gap = '10px'

    this.title = 'Memory Game'
    this.cards = []
    this.flippedCards = []
    this.matchedPairs = 0

    this.init()
  }

  /**
   * Initializes the game by creating and shuffling card pairs, then rendering them on the game board.
   */
  init () {
    // Create card pairs (e.g., 8 pairs = 16 cards)
    const images = ['🍎', '🍌', '🍒', '🍇', '🍋', '🍊', '🍑', '🍓']
    const cardPairs = [...images, ...images]

    // Shuffle cards
    this.shuffle(cardPairs)

    // Create card elements
    cardPairs.forEach((image, index) => {
      const card = new Card(image, index, this)
      this.cards.push(card)
      this.element.appendChild(card.element)
    })
  }

  /**
   * Shuffles an array in place using the Fisher-Yates algorithm.
   *
   * @param {Array} array - The array to shuffle.
   * @returns {Array} The shuffled array.
   */
  shuffle (array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
        ;[array[i], array[j]] = [array[j], array[i]]
    }
    return array
  }

  /**
   * Flips a card and checks for a match if two cards are flipped.
   *
   * @param {Card} card - The card to flip.
   */
  flipCard (card) {
    // Ignore if two cards are already flipped
    if (this.flippedCards.length === 2) return

    // Flip the card
    card.flip()
    this.flippedCards.push(card)

    // Check for match if two cards are flipped
    if (this.flippedCards.length === 2) {
      setTimeout(() => this.checkForMatch(), 1000)
    }
  }

  /**
   * Checks if the two flipped cards match and handles the game logic accordingly.
   */
  checkForMatch () {
    const [card1, card2] = this.flippedCards

    if (card1.image === card2.image) {
      // Match found
      card1.element.classList.add('matched')
      card2.element.classList.add('matched')
      this.matchedPairs++

      // Check if game is complete
      if (this.matchedPairs === this.cards.length / 2) {
        this.gameComplete()
      }
    } else {
      // No match, flip cards back
      card1.flip()
      card2.flip()
    }

    // Reset flipped cards
    this.flippedCards = []
  }

  /**
   * Handles the logic when the game is completed, such as displaying a congratulatory message.
   */
  gameComplete () {
    alert('Congratulations! You completed the memory game!')
    // Here you could implement game restart, etc.
  }
}
