/**
 * Sets up event listeners for the input and send button.
 */
export class MessageInput {
  /**
   * Creates an instance of MessageInput.
   *
   * @param {object} chat - The chat object to which messages will be sent.
   */
  constructor (chat) {
    this.chat = chat

    this.element = document.createElement('div')
    this.element.classList.add('message-input-container')
    this.element.style.display = 'flex'
    this.element.style.padding = '10px'
    this.element.style.borderTop = '1px solid #ddd'

    this.input = document.createElement('input')
    this.input.classList.add('chat-input')
    this.input.placeholder = 'Type a message...'
    this.input.style.flex = '1'
    this.input.style.padding = '8px'
    this.input.style.borderRadius = '20px'
    this.input.style.border = '1px solid #ddd'
    this.input.style.outline = 'none'
    this.element.appendChild(this.input)

    this.sendButton = document.createElement('button')
    this.sendButton.classList.add('chat-send')
    this.sendButton.textContent = 'Send'
    this.sendButton.style.marginLeft = '10px'
    this.sendButton.style.padding = '8px 15px'
    this.sendButton.style.borderRadius = '20px'
    this.sendButton.style.backgroundColor = '#0084ff'
    this.sendButton.style.color = 'white'
    this.sendButton.style.border = 'none'
    this.sendButton.style.cursor = 'pointer'
    this.element.appendChild(this.sendButton)

    this.setupEvents()
  }

  /**
   * Sets up event listeners for the send button and input field.
   * The send button triggers sending a message on click, and the input field
   * triggers sending a message when the Enter key is pressed.
   */
  setupEvents () {
    // Send message on button click
    this.sendButton.addEventListener('click', () => {
      this.sendMessage()
    })

    // Send message on Enter key
    this.input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.sendMessage()
      }
    })
  }

  /**
   * Sends the message typed in the input field to the chat.
   * Clears the input field after sending the message.
   */
  sendMessage () {
    const text = this.input.value.trim()
    if (text) {
      this.chat.sendMessage(text)
      this.input.value = ''
    }
  }
}
