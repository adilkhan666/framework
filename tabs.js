/**
 * Tabs Component
 * JavaScript functionality for tabbed interfaces
 */

class NexTabs {
  constructor(element) {
    this.container = element
    this.tabs = Array.from(this.container.querySelectorAll("[data-tab]"))
    this.panels = Array.from(this.container.querySelectorAll("[data-tab-panel]"))
    this.activeIndex = 0
    this.init()
  }

  init() {
    if (this.tabs.length === 0 || this.panels.length === 0) return

    // Set initial active tab
    this.tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => this.setActive(index))

      // Keyboard navigation
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault()
          this.next()
        } else if (e.key === "ArrowLeft") {
          e.preventDefault()
          this.previous()
        }
      })
    })

    // Show first tab by default
    this.setActive(0)
  }

  setActive(index) {
    if (index < 0 || index >= this.tabs.length) return

    // Update tabs
    this.tabs.forEach((tab, i) => {
      if (i === index) {
        tab.classList.add("active")
        tab.setAttribute("aria-selected", "true")
        tab.setAttribute("tabindex", "0")
      } else {
        tab.classList.remove("active")
        tab.setAttribute("aria-selected", "false")
        tab.setAttribute("tabindex", "-1")
      }
    })

    // Update panels
    this.panels.forEach((panel, i) => {
      if (i === index) {
        panel.classList.remove("hidden")
        panel.setAttribute("aria-hidden", "false")
      } else {
        panel.classList.add("hidden")
        panel.setAttribute("aria-hidden", "true")
      }
    })

    this.activeIndex = index
  }

  next() {
    const nextIndex = (this.activeIndex + 1) % this.tabs.length
    this.setActive(nextIndex)
    this.tabs[nextIndex].focus()
  }

  previous() {
    const prevIndex = (this.activeIndex - 1 + this.tabs.length) % this.tabs.length
    this.setActive(prevIndex)
    this.tabs[prevIndex].focus()
  }
}

// Initialize all tabs
document.addEventListener("DOMContentLoaded", () => {
  const tabContainers = document.querySelectorAll("[data-tabs]")
  tabContainers.forEach((container) => {
    const instance = new NexTabs(container)
    container._nexTabs = instance
  })
})

// Export for module usage
if (typeof module !== "undefined" && module.exports) {
  module.exports = NexTabs
}
