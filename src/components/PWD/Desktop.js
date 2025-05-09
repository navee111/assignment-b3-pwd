// Simple example of Desktop component structure
class Desktop {
  constructor() {
    this.windows = []
    this.dock = new Dock(this)
    this.init()
  }
  
  init() {
    // Set up desktop container
    this.element = document.createElement('div')
    this.element.classList.add('desktop')
    document.body.appendChild(this.element)
    
    // Add dock to desktop
    this.element.appendChild(this.dock.element)
    
    // Set up z-index management for windows
    this.nextZIndex = 1
  }
  
  createWindow(appType) {
    // Create a new window with the appropriate app
    const window = new Window(this)
    
    // Add the appropriate app content
    switch(appType) {
      case 'memory':
        window.setContent(new MemoryGame())
        break
      case 'messages':
        window.setContent(new Chat())
        break
      case 'custom':
        window.setContent(new YourCustomApp())
        break
    }
    
    this.windows.push(window)
    this.element.appendChild(window.element)
    
    // Focus the new window
    this.focusWindow(window)
    
    return window
  }
  
  focusWindow(window) {
    // Move the window to front
    window.element.style.zIndex = this.nextZIndex++
  }

  closeWindow(window) {
    // Remove window from desktop
    const index = this.windows.indexOf(window)
    if (index > -1) {
      this.windows.splice(index, 1)
      this.element.removeChild(window.element)
    }
  }
}
