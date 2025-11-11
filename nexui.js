/**
 * NexUI JavaScript Framework
 * Initialize all components
 */

// Import all component classes
const NexModal = {} // Placeholder for actual import or declaration
const NexDropdown = {} // Placeholder for actual import or declaration
const NexTabs = {} // Placeholder for actual import or declaration
const NexToast = {} // Placeholder for actual import or declaration
const NexAccordion = {} // Placeholder for actual import or declaration
const NexNavbar = {} // Placeholder for actual import or declaration

const components = {
  modal: NexModal,
  dropdown: NexDropdown,
  tabs: NexTabs,
  toast: NexToast,
  accordion: NexAccordion,
  navbar: NexNavbar,
}

// Theme management
const NexUI = {
  // Theme toggle
  setTheme(theme) {
    if (theme === "light" || theme === "dark") {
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

      localStorage.setItem("nexui-theme", theme)
      this.updateThemeIcon(theme)
    }
  },

  getTheme() {
    return localStorage.getItem("nexui-theme") || "dark"
  },

  toggleTheme() {
    const currentTheme = this.getTheme()
    const newTheme = currentTheme === "dark" ? "light" : "dark"
    this.setTheme(newTheme)
    return newTheme
  },

  updateThemeIcon(theme) {
    const lightIcon = document.getElementById("theme-icon-light")
    const darkIcon = document.getElementById("theme-icon-dark")

    if (lightIcon && darkIcon) {
      if (theme === "dark") {
        lightIcon.style.display = "block"
        darkIcon.style.display = "none"
      } else {
        lightIcon.style.display = "none"
        darkIcon.style.display = "block"
      }
    }
  },

  // Initialize theme
  initTheme() {
    const savedTheme = this.getTheme()
    this.setTheme(savedTheme)
  },

  // Toast helper
  toast: NexToast,

  // Version
  version: "1.0.0",
}

// Initialize theme on load
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    NexUI.initTheme()
  })
}

if (typeof window !== "undefined") {
  window.NexUI = NexUI
}

// Export for module usage
if (typeof module !== "undefined" && module.exports) {
  module.exports = NexUI
}
