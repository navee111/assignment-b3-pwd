/**
 * CustomApp is a class that implements a habit tracker application.
 * It manages user habits, state, and rendering of the UI.
 */
export class CustomApp {
  /**
   * Initializes the CustomApp instance with default values and renders the UI.
   */
  constructor () {
    this.title = 'Habit Tracker'
    this.element = document.createElement('div')
    this.element.style.padding = '20px'
    this.username = localStorage.getItem('habit-tracker-username') || ''
    this.defaultHabits = ['Drink Water', 'Exercise', 'Read', 'Meditate']
    this.render()
  }

  /**
   * Generates the key used to store and retrieve habits from localStorage for the current user.
   *
   * @returns {string} The key for storing habits.
   */
  getHabitsKey () {
    return `pwd-habit-tracker-habits-${this.username}`
  }

  /**
   * Generates the key used to store and retrieve the state from localStorage for the current user.
   *
   * @returns {string} The key for storing the state.
   */
  getStateKey () {
    return `pwd-habit-tracker-state-${this.username}`
  }

  /**
   * Loads the list of habits for the current user from localStorage.
   *
   * @returns {string[]} An array of habit names.
   */
  loadHabits () {
    return JSON.parse(localStorage.getItem(this.getHabitsKey())) || [...this.defaultHabits]
  }

  /**
   * Saves the current list of habits to localStorage for the current user.
   */
  saveHabits () {
    localStorage.setItem(this.getHabitsKey(), JSON.stringify(this.habits))
  }

  /**
   * Loads the saved state for the current user from localStorage.
   *
   * @returns {object} The saved state object or an empty object if no state is found.
   */
  loadState () {
    return JSON.parse(localStorage.getItem(this.getStateKey())) || {}
  }

  /**
   * Saves the current state of the application to localStorage for the current user.
   */
  saveState () {
    localStorage.setItem(this.getStateKey(), JSON.stringify(this.state))
  }

  /**
   * Gets the current date in the format YYYY-MM-DD.
   *
   * @returns {string} The current date as a string.
   */
  getToday () {
    return new Date().toISOString().slice(0, 10)
  }

  /**
   * Renders the main UI of the habit tracker application, including forms and habit list.
   */
  render () {
    this.element.innerHTML = `
      <h2 style="margin-top:0;">Habit Tracker</h2>
      <form class="username-form" style="margin-bottom:12px; display:flex; gap:8px; align-items:center;">
        <input type="text" class="username-input" placeholder="Enter your name..." style="flex:1; padding:6px 10px; border-radius:8px; border:1px solid #ccc;" maxlength="24" value="${this.username}" required />
        <button type="submit" style="padding:6px 14px; border-radius:8px; border:none; background:#3b82f6; color:white; font-weight:bold; cursor:pointer;">Set</button>
      </form>
      <form class="add-habit-form" style="margin-bottom:12px; display:flex; gap:8px;">
        <input type="text" class="add-habit-input" placeholder="Add a new habit..." style="flex:1; padding:6px 10px; border-radius:8px; border:1px solid #ccc;" maxlength="32" />
        <button type="submit" style="padding:6px 14px; border-radius:8px; border:none; background:#10b981; color:white; font-weight:bold; cursor:pointer;">Add</button>
      </form>
      <ul class="habit-list" style="list-style:none; padding:0; margin:0;"></ul>
      <div style="margin-top:14px; color:#888; font-size:0.95em;">Progress is saved for today only. User: <b>${this.username || 'Anonymous'}</b></div>
    `
    this.usernameForm = this.element.querySelector('.username-form')
    this.usernameInput = this.element.querySelector('.username-input')
    this.list = this.element.querySelector('.habit-list')
    this.addForm = this.element.querySelector('.add-habit-form')
    this.addInput = this.element.querySelector('.add-habit-input')

    this.usernameForm.addEventListener('submit', (e) => {
      e.preventDefault()
      const newName = this.usernameInput.value.trim()
      if (newName && newName !== this.username) {
        this.username = newName
        localStorage.setItem('habit-tracker-username', this.username)
        // Clear habits and state for new user
        this.habits = [...this.defaultHabits]
        this.state = {}
        this.saveHabits()
        this.saveState()
        this.render()
      }
    })

    this.habits = this.loadHabits()
    this.state = this.loadState()

    this.addForm.addEventListener('submit', (e) => {
      e.preventDefault()
      const val = this.addInput.value.trim()
      if (val && !this.habits.includes(val)) {
        this.habits.push(val)
        this.saveHabits()
        this.addInput.value = ''
        this.renderHabits()
      }
    })
    this.renderHabits()
  }

  /**
   * Renders the list of habits with checkboxes and remove buttons, allowing users to track and manage their habits.
   */
  renderHabits () {
    const today = this.getToday()
    if (!this.state[today]) this.state[today] = {}
    this.list.innerHTML = ''
    this.habits.forEach(habit => {
      const li = document.createElement('li')
      li.style.display = 'flex'
      li.style.alignItems = 'center'
      li.style.marginBottom = '8px'
      const checkbox = document.createElement('input')
      checkbox.type = 'checkbox'
      checkbox.checked = !!this.state[today][habit]
      checkbox.style.marginRight = '10px'
      checkbox.addEventListener('change', () => {
        this.state[today][habit] = checkbox.checked
        this.saveState()
      })
      const label = document.createElement('span')
      label.textContent = habit
      label.style.flex = '1'
      // Remove button
      const removeBtn = document.createElement('button')
      removeBtn.textContent = '🗑️'
      removeBtn.title = 'Remove habit'
      removeBtn.style.marginLeft = '8px'
      removeBtn.style.border = 'none'
      removeBtn.style.background = 'none'
      removeBtn.style.cursor = 'pointer'
      removeBtn.style.fontSize = '1.1em'
      removeBtn.addEventListener('click', () => {
        this.habits = this.habits.filter(h => h !== habit)
        delete this.state[today][habit]
        this.saveHabits()
        this.saveState()
        this.renderHabits()
      })
      li.appendChild(checkbox)
      li.appendChild(label)
      li.appendChild(removeBtn)
      this.list.appendChild(li)
    })
  }
}
