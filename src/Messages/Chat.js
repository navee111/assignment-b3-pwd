import { MessageInput } from './MessageInput.js'

/**
 * Represents a chat component that handles messages and WebSocket communication.
 */
export class Chat {
  /**
   * Initializes the Chat component by setting up the DOM structure and WebSocket connection.
   */
  constructor () {
    this.element = document.createElement('div')
    this.element.classList.add('chat')
    this.element.style.display = 'flex'
    this.element.style.flexDirection = 'column'
    this.element.style.height = '100%'

    this.title = 'Messages'

    this.messages = document.createElement('div')
    this.messages.classList.add('chat-messages')
    this.messages.style.flex = '1'
    this.messages.style.overflowY = 'auto'
    this.messages.style.padding = '10px'
    this.messages.style.display = 'flex'
    this.messages.style.flexDirection = 'column'
    this.messages.style.gap = '5px'
    this.element.appendChild(this.messages)

    // Use MessageInput component
    this.messageInput = new MessageInput(this)
    this.element.appendChild(this.messageInput.element)

    this.setupWebSocket()
  }

  /**
   * Sets up the WebSocket connection and handles incoming messages, connection events, and disconnection events.
   */
  setupWebSocket () {
    // Connect to WebSocket server
    this.socket = new WebSocket('ws://vhost3.lnu.se:20080/socket/')

    this.socket.addEventListener('open', () => {
      this.addMessage('System', 'Connected to chat server')
    })

    this.socket.addEventListener('message', (event) => {
      try {
        const data = JSON.parse(event.data)

        // Handle different message types
        if (data.type === 'message') {
          this.addMessage(data.username || 'Anonymous', data.data)
        }
      } catch (error) {
        console.error('Error parsing message:', error)
      }
    })

    this.socket.addEventListener('close', () => {
      this.addMessage('System', 'Disconnected from chat server')
    })
  }

  /**
   * Sends a message to the WebSocket server and displays it in the chat.
   *
   * @param {string} text - The message text to be sent.
   */
  sendMessage (text) {
    if (text.trim() === '') return

    const message = {
      type: 'message',
      data: text,
      username: 'You', // You could implement a username input
      channel: 'my-channel',
      key: 'eDBE76deU7L0H9mEBgxUKVR0VCnq0XBd'
    }

    if (this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(message))
      // Add your own message to the chat
      this.addMessage(message.username, message.data)
    } else {
      this.addMessage('System', 'Not connected to server')
    }
  }

  /**
   * Adds a message to the chat display.
   *
   * @param {string} username - The name of the user sending the message.
   * @param {string} text - The content of the message.
   */
  addMessage (username, text) {
    const messageElement = document.createElement('div')
    messageElement.classList.add('chat-message')
    messageElement.style.padding = '5px 10px'
    messageElement.style.borderRadius = '10px'
    messageElement.style.backgroundColor = '#f1f1f1'
    messageElement.style.maxWidth = '80%'
    messageElement.style.wordBreak = 'break-word'

    // Position messages differently based on who sent them
    if (username === 'You') {
      messageElement.style.alignSelf = 'flex-end'
      messageElement.style.backgroundColor = '#dcf8c6'
    } else {
      messageElement.style.alignSelf = 'flex-start'
    }

    const usernameElement = document.createElement('span')
    usernameElement.classList.add('chat-username')
    usernameElement.style.fontWeight = 'bold'
    usernameElement.textContent = username + ': '

    const textElement = document.createElement('span')
    textElement.classList.add('chat-text')
    textElement.textContent = text

    messageElement.appendChild(usernameElement)
    messageElement.appendChild(textElement)

    this.messages.appendChild(messageElement)
    this.messages.scrollTop = this.messages.scrollHeight
  }
}
