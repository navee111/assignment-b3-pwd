/**
 *
 */
export class Card {
  /**
   * Creates an instance of a Card.
   *
   * @param {string} image - The image or text displayed on the back of the card.
   * @param {number} index - The index of the card in the game.
   * @param {object} game - The game instance to which the card belongs.
   */
  constructor (image, index, game) {
    this.image = image
    this.index = index
    this.game = game
    this.isFlipped = false

    this.element = document.createElement('div')
    this.element.classList.add('card')
    this.element.style.width = '80px'
    this.element.style.height = '80px'
    this.element.style.position = 'relative'
    this.element.style.transformStyle = 'preserve-3d'
    this.element.style.transition = 'transform 0.5s'
    this.element.style.cursor = 'pointer'

    this.frontFace = document.createElement('div')
    this.frontFace.classList.add('card-face', 'card-front')
    this.frontFace.style.position = 'absolute'
    this.frontFace.style.width = '100%'
    this.frontFace.style.height = '100%'
    this.frontFace.style.display = 'flex'
    this.frontFace.style.justifyContent = 'center'
    this.frontFace.style.alignItems = 'center'
    this.frontFace.style.borderRadius = '5px'
    this.frontFace.style.backfaceVisibility = 'hidden'
    this.frontFace.style.backgroundColor = '#7ab5ff'
    this.frontFace.style.fontSize = '24px'
    this.frontFace.textContent = '?'

    this.backFace = document.createElement('div')
    this.backFace.classList.add('card-face', 'card-back')
    this.backFace.style.position = 'absolute'
    this.backFace.style.width = '100%'
    this.backFace.style.height = '100%'
    this.backFace.style.display = 'flex'
    this.backFace.style.justifyContent = 'center'
    this.backFace.style.alignItems = 'center'
    this.backFace.style.borderRadius = '5px'
    this.backFace.style.backfaceVisibility = 'hidden'
    this.backFace.style.backgroundColor = '#e5e5e5'
    this.backFace.style.transform = 'rotateY(180deg)'
    this.backFace.style.fontSize = '24px'
    this.backFace.textContent = image

    this.element.appendChild(this.frontFace)
    this.element.appendChild(this.backFace)

    this.element.addEventListener('click', () => {
      if (!this.isFlipped && !this.element.classList.contains('matched')) {
        this.game.flipCard(this)
      }
    })
  }

  /**
   * Flips the card to show either its front or back face.
   */
  flip () {
    this.isFlipped = !this.isFlipped

    if (this.isFlipped) {
      this.element.style.transform = 'rotateY(180deg)'
    } else {
      this.element.style.transform = 'rotateY(0)'
    }
  }
}
