/**
 * NexUI Theme Toggle
 * Handles switching between light and dark themes
 */

class ThemeManager {
  constructor() {
    this.THEME_KEY = "nexui-theme"
    this.currentTheme = this.getStoredTheme() || this.getSystemTheme()
    this.init()
  }

  init() {
    // Apply stored theme
    this.applyTheme(this.currentTheme)

    // Setup toggle button if exists
    const toggleButton = document.getElementById("theme-toggle")
    if (toggleButton) {
      toggleButton.addEventListener("click", () => this.toggle())
    }

    // Listen for system theme changes
    if (window.matchMedia) {
      window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
        if (!this.getStoredTheme()) {
          this.applyTheme(e.matches ? "dark" : "light")
        }
      })
    }
  }

  getSystemTheme() {
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark"
    }
    return "light"
  }

  getStoredTheme() {
    try {
      return localStorage.getItem(this.THEME_KEY)
    } catch (e) {
      return null
    }
  }

  setStoredTheme(theme) {
    try {
      localStorage.setItem(this.THEME_KEY, theme)
    } catch (e) {
      console.warn("Unable to save theme preference")
    }
  }

  applyTheme(theme) {
    this.currentTheme = theme
    const html = document.documentElement

    if (theme === "light") {
      html.setAttribute("data-theme", "light")
      html.classList.remove("dark")
      html.classList.add("light")
    } else {
      html.removeAttribute("data-theme")
      html.classList.remove("light")
      html.classList.add("dark")
    }

    this.updateIcon()
  }

  updateIcon() {
    const lightIcon = document.getElementById("theme-icon-light")
    const darkIcon = document.getElementById("theme-icon-dark")

    if (lightIcon && darkIcon) {
      if (this.currentTheme === "dark") {
        lightIcon.style.display = "block"
        darkIcon.style.display = "none"
      } else {
        lightIcon.style.display = "none"
        darkIcon.style.display = "block"
      }
    }
  }

  toggle() {
    const newTheme = this.currentTheme === "dark" ? "light" : "dark"
    this.applyTheme(newTheme)
    this.setStoredTheme(newTheme)
  }

  setTheme(theme) {
    if (theme === "light" || theme === "dark") {
      this.applyTheme(theme)
      this.setStoredTheme(theme)
    }
  }

  getTheme() {
    return this.currentTheme
  }
}

// Initialize theme manager
const themeManager = new ThemeManager()

// Expose API
window.NexUI = window.NexUI || {}
window.NexUI.toggleTheme = () => themeManager.toggle()
window.NexUI.setTheme = (theme) => themeManager.setTheme(theme)
window.NexUI.getTheme = () => themeManager.getTheme()
