import { Desktop } from './components/Desktop.js'

console.log('Main.js loaded')

document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM loaded, creating Desktop')
  try {
    const desktop = new Desktop()
    console.log('Desktop created successfully')
    // Automatically open Memory and Chat windows
    desktop.createWindow('memory')
    desktop.createWindow('messages')
  } catch (error) {
    console.error('Error creating Desktop:', error)
    document.body.innerHTML = `<div style="color: red; padding: 20px;">Error: ${error.message}</div>`
  }
})
