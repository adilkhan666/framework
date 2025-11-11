/**
 * Dropdown Component
 * JavaScript functionality for dropdown menus
 */

class NexDropdown {
  constructor(element) {
    this.dropdown = element
    this.trigger = this.dropdown.querySelector("[data-dropdown-trigger]")
    this.menu = this.dropdown.querySelector(".dropdown-menu")
    this.isOpen = false
    this.init()
  }

  init() {
    if (!this.trigger || !this.menu) return

    // Toggle on trigger click
    this.trigger.addEventListener("click", (e) => {
      e.stopPropagation()
      this.toggle()
    })

    // Close on outside click
    document.addEventListener("click", (e) => {
      if (this.isOpen && !this.dropdown.contains(e.target)) {
        this.close()
      }
    })

    // Close on escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.isOpen) {
        this.close()
      }
    })

    // Close on item click
    const items = this.menu.querySelectorAll(".dropdown-item")
    items.forEach((item) => {
      item.addEventListener("click", () => {
        this.close()
      })
    })
  }

  open() {
    this.menu.classList.add("show")
    this.isOpen = true
    this.trigger.setAttribute("aria-expanded", "true")
  }

  close() {
    this.menu.classList.remove("show")
    this.isOpen = false
    this.trigger.setAttribute("aria-expanded", "false")
  }

  toggle() {
    if (this.isOpen) {
      this.close()
    } else {
      this.open()
    }
  }
}

// Initialize all dropdowns
document.addEventListener("DOMContentLoaded", () => {
  const dropdowns = document.querySelectorAll(".dropdown")
  dropdowns.forEach((dropdown) => {
    const instance = new NexDropdown(dropdown)
    dropdown._nexDropdown = instance
  })
})

// Export for module usage
if (typeof module !== "undefined" && module.exports) {
  module.exports = NexDropdown
}
