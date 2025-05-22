import { Dock } from './Dock.js'
import { Window } from './Window.js'
import { MemoryGame } from './MemoryGames/MemoryGames.js'
import { Chat } from './Messages/Chat.js'
import { CustomApp } from './CustomApp/index.js'

/**
 * Represents the main desktop environment of the application.
 * Manages windows, dock, and background customization.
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
   * Initializes the desktop environment by creating the main container,
   * setting up the initial background, and adding the dock.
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
   * Sets the background image of the desktop.
   *
   * @param {string} imagePath - The path to the background image file.
   */
  setBackgroundImage (imagePath) {
    this.element.style.backgroundImage = `url(${imagePath})`
    this.element.style.backgroundSize = 'cover'
    this.element.style.backgroundPosition = 'center'
  }

  /**
   * Adds a background changer button to the desktop that allows cycling through available backgrounds.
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
   * Creates a new window with the specified application type.
   *
   * @param {string} appType - The type of application to create ('memory', 'messages', or 'custom').
   * @returns {Window} The newly created window instance.
   */
  createWindow (appType) {
    console.log('Creating window for:', appType)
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
   * Brings the specified window to the front by adjusting its z-index.
   *
   * @param {Window} window - The window instance to focus.
   */
  focusWindow (window) {
    // Move the window to front
    window.element.style.zIndex = this.nextZIndex++
  }

  /**
   * Removes a window from the desktop and cleans up its resources.
   *
   * @param {Window} window - The window instance to close.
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
