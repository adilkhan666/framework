/**
 * Accordion Component
 * JavaScript functionality for accordion/collapsible sections
 */

class NexAccordion {
  constructor(element) {
    this.accordion = element
    this.items = Array.from(this.accordion.querySelectorAll("[data-accordion-item]"))
    this.allowMultiple = this.accordion.hasAttribute("data-accordion-multiple")
    this.init()
  }

  init() {
    this.items.forEach((item, index) => {
      const trigger = item.querySelector("[data-accordion-trigger]")
      const content = item.querySelector("[data-accordion-content]")

      if (!trigger || !content) return

      trigger.addEventListener("click", () => {
        this.toggle(index)
      })

      // Set initial state
      if (!item.classList.contains("active")) {
        content.style.maxHeight = "0"
        content.style.overflow = "hidden"
      }
    })
  }

  toggle(index) {
    const item = this.items[index]
    const trigger = item.querySelector("[data-accordion-trigger]")
    const content = item.querySelector("[data-accordion-content]")
    const isActive = item.classList.contains("active")

    if (!this.allowMultiple) {
      // Close all other items
      this.items.forEach((otherItem, otherIndex) => {
        if (otherIndex !== index && otherItem.classList.contains("active")) {
          this.close(otherIndex)
        }
      })
    }

    if (isActive) {
      this.close(index)
    } else {
      this.open(index)
    }
  }

  open(index) {
    const item = this.items[index]
    const trigger = item.querySelector("[data-accordion-trigger]")
    const content = item.querySelector("[data-accordion-content]")

    item.classList.add("active")
    trigger.setAttribute("aria-expanded", "true")
    content.style.maxHeight = content.scrollHeight + "px"
    content.style.overflow = "visible"
  }

  close(index) {
    const item = this.items[index]
    const trigger = item.querySelector("[data-accordion-trigger]")
    const content = item.querySelector("[data-accordion-content]")

    item.classList.remove("active")
    trigger.setAttribute("aria-expanded", "false")
    content.style.maxHeight = "0"
    content.style.overflow = "hidden"
  }
}

// Initialize all accordions
document.addEventListener("DOMContentLoaded", () => {
  const accordions = document.querySelectorAll("[data-accordion]")
  accordions.forEach((accordion) => {
    const instance = new NexAccordion(accordion)
    accordion._nexAccordion = instance
  })
})

// Export for module usage
if (typeof module !== "undefined" && module.exports) {
  module.exports = NexAccordion
}
