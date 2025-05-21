/**
 *
 */
export class Dock {
  /**
   * Initializes the Dock component with a reference to the desktop.
   *
   * @param {object} desktop - The desktop instance to which the dock belongs.
   */
  constructor (desktop) {
    this.desktop = desktop
    this.element = document.createElement('div')
    this.element.classList.add('dock')

    // Position at bottom center
    this.element.style.position = 'absolute'
    this.element.style.bottom = '20px'
    this.element.style.left = '50%'
    this.element.style.transform = 'translateX(-50%)'
    this.element.style.display = 'flex'
    this.element.style.gap = '10px'
    this.element.style.padding = '10px'
    this.element.style.borderRadius = '10px'
    this.element.style.backgroundColor = 'rgba(255, 255, 255, 0.3)'
    this.element.style.backdropFilter = 'blur(10px)'

    this.addAppIcon('memory', '🎮')
    this.addAppIcon('messages', '💬')
    this.addAppIcon('custom', '🔍')
  }

  /**
   * Adds an application icon to the dock.
   *
   * @param {string} appType - The type of the application (e.g., 'memory', 'messages').
   * @param {string} emoji - The emoji representing the application.
   */
  addAppIcon (appType, emoji) {
    const icon = document.createElement('div')
    icon.classList.add('dock-icon')
    icon.textContent = emoji

    // Style the icon
    icon.style.width = '50px'
    icon.style.height = '50px'
    icon.style.borderRadius = '10px'
    icon.style.backgroundColor = 'rgba(255, 255, 255, 0.8)'
    icon.style.display = 'flex'
    icon.style.justifyContent = 'center'
    icon.style.alignItems = 'center'
    icon.style.fontSize = '24px'
    icon.style.cursor = 'pointer'
    icon.style.transition = 'transform 0.2s'

    // Hover effect
    icon.addEventListener('mouseenter', () => {
      icon.style.transform = 'scale(1.1)'
    })

    icon.addEventListener('mouseleave', () => {
      icon.style.transform = 'scale(1)'
    })

    // Click to open app
    icon.addEventListener('click', () => {
      this.desktop.createWindow(appType)
    })

    this.element.appendChild(icon)
  }
}
