const WS_URL = 'wss://courselab.lnu.se/message-app/socket'
const CHANNEL = 'my, not so secret, channel'
const API_KEY = 'eDBE76deU7L0H9mEBgxUKVR0VCnq0XBd'
const MAX_MESSAGES = 10

// Common emojis for quick access
const COMMON_EMOJIS = ['😊', '😂', '❤️', '👍', '🎮', '🎵', '🎨', '📚', '🎯', '🌟', '🎪', '🎭', '🎲', '🎸', '🎨', '🎬']

/**
 * Represents a chat component for sending and receiving messages.
 */
export class Chat {
  /**
   * Initializes the Chat component and sets up the DOM structure.
   */
  constructor () {
    this.title = 'Messages'
    this.username = localStorage.getItem('chat-username') || ''
    this.element = document.createElement('div')
    this.element.style.padding = '20px'
    this.element.style.width = '320px'
    this.element.style.maxWidth = '100%'
    this.element.innerHTML = `
      <h2 style="margin-top:0; margin-bottom:10px;">Messages</h2>
      <form class="username-form" style="margin-bottom:8px; display:flex; gap:8px; align-items:center;">
        <input type="text" class="username-input" placeholder="Enter your name..." style="flex:1; padding:6px 10px; border-radius:14px; border:1px solid #ccc; font-size:1em;" maxlength="16" />
        <button type="submit" style="padding:6px 14px; border-radius:14px; border:none; background:#10b981; color:white; font-weight:bold; font-size:1em; cursor:pointer;">Set</button>
      </form>
      <div class="current-username" style="margin-bottom:6px; font-size:0.95em; color:#555; font-style:italic;"></div>
      <div class="chat-messages" style="height:160px; overflow-y:auto; border-radius:10px; border:1px solid #e0e0e0; margin-bottom:10px; background:#f7f7fa; padding:10px; box-shadow:0 2px 8px rgba(0,0,0,0.04);"></div>
      <div class="emoji-picker" style="display:none; position:absolute; bottom:100px; left:20px; background:white; border-radius:10px; padding:10px; box-shadow:0 4px 12px rgba(0,0,0,0.1); z-index:1000;">
        <div class="emoji-grid" style="display:grid; grid-template-columns:repeat(5,1fr); gap:8px;"></div>
      </div>
      <form class="chat-form" style="display:flex; gap:8px; align-items:center;">
        <button type="button" class="emoji-button" style="padding:10px; border-radius:20px; border:1px solid #ccc; background:white; cursor:pointer; font-size:1.2em;">😊</button>
        <input type="text" class="chat-input" placeholder="Type a message..." style="flex:1; padding:10px; border-radius:20px; border:1px solid #ccc; outline:none; font-size:1em;" required />
        <button type="submit" style="padding:10px 18px; border-radius:20px; border:none; background:#3b82f6; color:white; font-weight:bold; font-size:1em; cursor:pointer; transition:background 0.2s;">Send</button>
      </form>
    `
    this.usernameForm = this.element.querySelector('.username-form')
    this.usernameInput = this.element.querySelector('.username-input')
    this.currentUsernameDiv = this.element.querySelector('.current-username')
    this.messagesDiv = this.element.querySelector('.chat-messages')
    this.form = this.element.querySelector('.chat-form')
    this.input = this.element.querySelector('.chat-input')
    this.emojiButton = this.element.querySelector('.emoji-button')
    this.emojiPicker = this.element.querySelector('.emoji-picker')
    this.emojiGrid = this.element.querySelector('.emoji-grid')
    this.messages = []

    // Initialize emoji picker
    this.initializeEmojiPicker()

    this.updateUsernameDisplay()
    this.usernameInput.value = this.username
    this.usernameForm.addEventListener('submit', (e) => {
      e.preventDefault()
      this.username = this.usernameInput.value.trim()
      localStorage.setItem('chat-username', this.username)
      this.updateUsernameDisplay()
      this.input.focus()
    })
    this.connectWebSocket()
    this.form.addEventListener('submit', (e) => {
      e.preventDefault()
      this.sendMessage(this.input.value)
      this.input.value = ''
    })
    // Auto-focus input when window is opened
    setTimeout(() => {
      if (!this.username) {
        this.usernameInput.focus()
      } else {
        this.input.focus()
      }
    }, 200)
  }

  /**
   * Initializes the emoji picker by populating the emoji grid and setting up event listeners.
   */
  initializeEmojiPicker () {
    // Populate emoji grid
    COMMON_EMOJIS.forEach(emoji => {
      const emojiButton = document.createElement('button')
      emojiButton.textContent = emoji
      emojiButton.style.padding = '8px'
      emojiButton.style.border = 'none'
      emojiButton.style.background = 'none'
      emojiButton.style.cursor = 'pointer'
      emojiButton.style.fontSize = '1.2em'
      emojiButton.style.borderRadius = '4px'
      emojiButton.addEventListener('mouseover', () => {
        emojiButton.style.background = '#f0f0f0'
      })
      emojiButton.addEventListener('mouseout', () => {
        emojiButton.style.background = 'none'
      })
      emojiButton.addEventListener('click', () => {
        this.input.value += emoji
        this.emojiPicker.style.display = 'none'
        this.input.focus()
      })
      this.emojiGrid.appendChild(emojiButton)
    })

    // Toggle emoji picker
    this.emojiButton.addEventListener('click', () => {
      this.emojiPicker.style.display = this.emojiPicker.style.display === 'none' ? 'block' : 'none'
    })

    // Close emoji picker when clicking outside
    document.addEventListener('click', (e) => {
      if (!this.emojiPicker.contains(e.target) && e.target !== this.emojiButton) {
        this.emojiPicker.style.display = 'none'
      }
    })
  }

  /**
   * Updates the display to show the current username or 'Anonymous' if no username is set.
   */
  updateUsernameDisplay () {
    this.currentUsernameDiv.textContent = `You are: ${this.username || 'Anonymous'}`
  }

  /**
   * Establishes a WebSocket connection to the server and sets up event listeners for handling messages.
   */
  connectWebSocket () {
    this.ws = new WebSocket(WS_URL)
    this.ws.addEventListener('open', () => {
      this.ws.send(JSON.stringify({ type: 'join', channel: CHANNEL, key: API_KEY }))
    })
    this.ws.addEventListener('message', (event) => {
      const data = JSON.parse(event.data)
      if (data.type === 'message' && data.channel === CHANNEL) {
        this.addMessage(data)
      }
    })
    this.ws.addEventListener('close', () => {
      setTimeout(() => this.connectWebSocket(), 2000)
    })
  }

  /**
   * Sends a message to the WebSocket server.
   *
   * @param {string} text - The message text to be sent.
   */
  sendMessage (text) {
    if (!text.trim()) return
    const msg = {
      type: 'message',
      data: text,
      channel: CHANNEL,
      key: API_KEY,
      username: this.username || 'Anonymous'
    }
    this.ws.send(JSON.stringify(msg))
  }

  /**
   * Adds a new message to the chat, ensures the message list does not exceed the maximum limit,
   * and re-renders the messages.
   *
   * @param {object} msg - The message object containing data and metadata.
   */
  addMessage (msg) {
    this.messages.push(msg)
    if (this.messages.length > MAX_MESSAGES) {
      this.messages.shift()
    }
    this.renderMessages()
  }

  /**
   * Renders the chat messages in the chat window.
   */
  renderMessages () {
    this.messagesDiv.innerHTML = this.messages.map(m => {
      const isMine = m.username === (this.username || 'Anonymous')
      return `<div style="display:flex; margin-bottom:8px; ${isMine ? 'justify-content:flex-end;' : 'justify-content:flex-start;'}">
        <div style="max-width:70%; padding:8px 14px; border-radius:18px; font-size:1em; background:${isMine ? '#3b82f6' : '#e5e7eb'}; color:${isMine ? 'white' : '#222'}; box-shadow:0 1px 4px rgba(0,0,0,0.04);">
          <span style="font-weight:bold; font-size:0.95em;">${m.username || 'Anonymous'}</span><br/>
          <span>${m.data}</span>
        </div>
      </div>`
    }).join('')
    this.messagesDiv.scrollTop = this.messagesDiv.scrollHeight
  }
}
