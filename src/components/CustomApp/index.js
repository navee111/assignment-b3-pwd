/**
 * Represents a custom application.
 */
export class CustomApp {
  /**
   * Initializes a new instance of the CustomApp class.
   */
  constructor () {
    this.title = 'Custom App'
    this.element = document.createElement('div')
    this.element.textContent = 'This is the custom app!'
  }
}
