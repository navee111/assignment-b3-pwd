/**
 * Represents a window in the desktop environment.
 * Handles window creation, dragging, focusing, and content management.
 */
export class Window {
  /**
   * @typedef {object} Desktop
   * @property {HTMLElement} element - The main desktop container element.
   * @property {Array} window - Array of Window instances currently open on the desktop.
   */
  /**
   * Creates a new window instance and initializes its properties.
   *
   * @param {Desktop} desktop - The desktop instance to which this window belongs.
   */
  constructor (desktop) {
    this.desktop = desktop
    this.element = document.createElement('div')
    this.element.classList.add('window')

    // Set initial position and dimensions
    this.element.style.position = 'absolute'
    this.element.style.top = '100px'
    this.element.style.left = '100px'
    this.element.style.width = '400px'
    this.element.style.height = '300px'
    this.element.style.backgroundColor = 'white'
    this.element.style.borderRadius = '10px'
    this.element.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.3)'
    this.element.style.display = 'flex'
    this.element.style.flexDirection = 'column'
    this.element.style.overflow = 'hidden'

    this.titleBar = document.createElement('div')
    this.titleBar.classList.add('window-title-bar')
    this.titleBar.style.height = '30px'
    this.titleBar.style.backgroundColor = '#f0f0f0'
    this.titleBar.style.display = 'flex'
    this.titleBar.style.alignItems = 'center'
    this.titleBar.style.padding = '0 10px'
    this.titleBar.style.cursor = 'move'
    this.titleBar.style.userSelect = 'none'
    this.element.appendChild(this.titleBar)

    this.closeButton = document.createElement('button')
    this.closeButton.classList.add('window-close')
    this.closeButton.textContent = 'X'
    this.closeButton.style.marginLeft = 'auto'
    this.closeButton.style.background = 'none'
    this.closeButton.style.border = 'none'
    this.closeButton.style.color = '#ff3b30'
    this.closeButton.style.fontWeight = 'bold'
    this.closeButton.style.cursor = 'pointer'
    this.titleBar.appendChild(this.closeButton)

    this.content = document.createElement('div')
    this.content.classList.add('window-content')
    this.content.style.flex = '1'
    this.content.style.padding = '10px'
    this.content.style.overflow = 'auto'
    this.element.appendChild(this.content)

    this.setupDragging()
    this.setupEvents()
  }

  /**
   * Sets up the dragging functionality for the window, allowing it to be moved
   * by clicking and dragging the title bar.
   *
   * @returns {void}
   */
  setupDragging () {
    let offsetX; let offsetY; let isDragging = false

    this.titleBar.addEventListener('mousedown', (e) => {
      isDragging = true
      offsetX = e.clientX - this.element.offsetLeft
      offsetY = e.clientY - this.element.offsetTop
      this.desktop.focusWindow(this)
    })

    document.addEventListener('mousemove', (e) => {
      if (isDragging) {
        this.element.style.left = (e.clientX - offsetX) + 'px'
        this.element.style.top = (e.clientY - offsetY) + 'px'
      }
    })

    document.addEventListener('mouseup', () => {
      isDragging = false
    })
  }

  /**
   * Sets up event listeners for the window, including focus and close actions.
   *
   * @returns {void}
   */
  setupEvents () {
    // Focus window when clicked
    this.element.addEventListener('mousedown', () => {
      this.desktop.focusWindow(this)
    })

    // Close window when close button clicked
    this.closeButton.addEventListener('click', () => {
      this.desktop.closeWindow(this)
    })
  }

  /**
   * Sets the content of the window by attaching the provided app's element
   * and optionally updates the window title if the app provides one.
   *
   * @param {object} app - The application instance containing the content and title.
   * @param {HTMLElement} app.element - The DOM element containing the app's content.
   * @param {string} [app.title] - Optional title for the window.
   * @returns {void}
   */
  setContent (app) {
    // Clear existing content
    while (this.content.firstChild) {
      this.content.removeChild(this.content.firstChild)
    }

    // Set new content
    this.app = app
    this.content.appendChild(app.element)

    // Set the window title if the app provides one
    if (app.title) {
      const titleElement = document.createElement('span')
      titleElement.textContent = app.title
      this.titleBar.insertBefore(titleElement, this.closeButton)
    }
  }
}
