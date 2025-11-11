/**
 * Modal Component
 * JavaScript functionality for modal dialogs
 */

class NexModal {
  constructor(element) {
    this.modal = element
    this.overlay = this.modal.closest(".modal-overlay")
    this.closeButtons = this.modal.querySelectorAll("[data-modal-close]")
    this.init()
  }

  init() {
    // Close on button click
    this.closeButtons.forEach((button) => {
      button.addEventListener("click", () => this.close())
    })

    // Close on overlay click
    if (this.overlay) {
      this.overlay.addEventListener("click", (e) => {
        if (e.target === this.overlay) {
          this.close()
        }
      })
    }

    // Close on escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.isOpen()) {
        this.close()
      }
    })
  }

  open() {
    if (this.overlay) {
      this.overlay.style.display = "flex"
      document.body.style.overflow = "hidden"

      // Focus trap
      const focusableElements = this.modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (focusableElements.length > 0) {
        focusableElements[0].focus()
      }
    }
  }

  close() {
    if (this.overlay) {
      this.overlay.style.display = "none"
      document.body.style.overflow = ""
    }
  }

  isOpen() {
    return this.overlay && this.overlay.style.display === "flex"
  }

  toggle() {
    if (this.isOpen()) {
      this.close()
    } else {
      this.open()
    }
  }
}

// Initialize all modals
document.addEventListener("DOMContentLoaded", () => {
  const modals = document.querySelectorAll(".modal")
  modals.forEach((modal) => {
    const instance = new NexModal(modal)
    modal._nexModal = instance
  })

  // Handle modal triggers
  const triggers = document.querySelectorAll("[data-modal-target]")
  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetId = trigger.getAttribute("data-modal-target")
      const modal = document.querySelector(targetId)
      if (modal && modal._nexModal) {
        modal._nexModal.open()
      }
    })
  })
})

// Export for module usage
if (typeof module !== "undefined" && module.exports) {
  module.exports = NexModal
}
