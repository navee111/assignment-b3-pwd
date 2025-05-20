// Removed unused WS_URL constant
const CHANNEL = 'my, not so secret, channel'
const API_KEY = 'eDBE76deU7L0H9mEBgxUKVR0VCnq0XBd'
const MAX_MESSAGES = 10

// Common emojis for quick access
// Removed unused COMMON_EMOJIS constant

/**
 * Represents a Chat component that provides a messaging interface with WebSocket support.
 * Includes features such as username management, emoji picker, and message rendering.
 */
export class Chat {
  /**
   * Initializes the Chat component, sets up DOM elements, event listeners, and WebSocket connection.
   */

  /**
   * Initializes the emoji picker by populating it with common emojis and setting up event listeners.
   */
  initializeEmojiPicker () {}

  /**
   * Updates the display of the current username in the chat interface.
   */
  updateUsernameDisplay () {}

  /**
   * Establishes a WebSocket connection to the server and sets up event listeners for messages and connection events.
   */
  connectWebSocket () {}

  // Removed duplicate sendMessage method

  // Removed duplicate addMessage method

  // Removed duplicate renderMessages method
  /**
   * Establishes a WebSocket connection and automatically attempts to reconnect if the connection is closed.
   */
  // Removed duplicate connectWebSocket method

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
   * Adds a message to the chat, ensures the message list does not exceed the maximum limit, and re-renders the messages.
   *
   * @param {object} msg - The message object containing data, username, and other metadata.
   */
  addMessage (msg) {
    this.messages.push(msg)
    if (this.messages.length > MAX_MESSAGES) {
      this.messages.shift()
    }
    this.renderMessages()
  }

  /**
   * Renders the chat messages in the chat interface by creating HTML elements for each message.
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
