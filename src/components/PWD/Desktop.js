import { Dock } from './Dock.js'
import { Window } from './Window.js'
import { MemoryGame } from './MemoryGames/MemoryGames.js'
import { Chat } from './Messages/Chat.js'
import { CustomApp } from './CustomApp/index.js'

/**
 *
 */
export class Desktop {
  /**
   * Initializes a new instance of the Desktop class, setting up the dock, background options, and other properties.
   */
  constructor () {
    this.windows = []
    this.dock = new Dock(this)
    this.backgroundOptions = [
      '/backgrounds/bg-mountain.jpg',
      '/backgrounds/bg-ocean.jpg',
      '/backgrounds/bg-forest.jpg'
    ]
    this.currentBackground = 0
    this.init()
  }

  /**
   *
   */
  init () {
    // Set up desktop container
    this.element = document.createElement('div')
    this.element.classList.add('desktop')
    document.body.appendChild(this.element)

    // Set initial background
    this.setBackgroundImage(this.backgroundOptions[this.currentBackground])

    // Add dock to desktop
    this.element.appendChild(this.dock.element)

    // Add background customization button
    this.addBackgroundChanger()

    // Set up z-index management for windows
    this.nextZIndex = 1
  }

  /**
   *
   * @param imagePath
   */
  setBackgroundImage (imagePath) {
    this.element.style.backgroundImage = `url(${imagePath})`
    this.element.style.backgroundSize = 'cover'
    this.element.style.backgroundPosition = 'center'
  }

  /**
   *
   */
  addBackgroundChanger () {
    // Create a background changer button (as a custom feature)
    const bgButton = document.createElement('button')
    bgButton.classList.add('bg-changer')
    bgButton.textContent = 'Change Background'
    bgButton.style.position = 'absolute'
    bgButton.style.bottom = '10px'
    bgButton.style.right = '10px'

    bgButton.addEventListener('click', () => {
      // Cycle to next background
      this.currentBackground = (this.currentBackground + 1) % this.backgroundOptions.length
      this.setBackgroundImage(this.backgroundOptions[this.currentBackground])
    })

    this.element.appendChild(bgButton)
  }

  /**
   *
   * @param appType
   */
  createWindow (appType) {
    // Create a new window with the appropriate app.
    const window = new Window(this)

    // Add the appropriate app content
    switch (appType) {
      case 'memory':
        window.setContent(new MemoryGame())
        break
      case 'messages':
        window.setContent(new Chat())
        break
      case 'custom':
        window.setContent(new CustomApp())
        break
    }

    this.windows.push(window)
    this.element.appendChild(window.element)

    // Focus the new window
    this.focusWindow(window)

    return window
  }

  /**
   *
   * @param window
   */
  focusWindow (window) {
    // Move the window to front
    window.element.style.zIndex = this.nextZIndex++
  }

  /**
   *
   * @param window
   */
  closeWindow (window) {
    // Remove window from desktop
    const index = this.windows.indexOf(window)
    if (index > -1) {
      this.windows.splice(index, 1)
      this.element.removeChild(window.element)
    }
  }
}
