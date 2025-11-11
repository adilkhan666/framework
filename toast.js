/**
 * Toast Component
 * JavaScript functionality for toast notifications
 */

class NexToast {
  constructor() {
    this.container = null
    this.toasts = []
    this.init()
  }

  init() {
    // Create toast container if it doesn't exist
    if (!document.querySelector(".toast-container")) {
      this.container = document.createElement("div")
      this.container.className = "toast-container"
      document.body.appendChild(this.container)
    } else {
      this.container = document.querySelector(".toast-container")
    }
  }

  show(options = {}) {
    const { message = "", type = "info", duration = 3000, dismissible = true } = options

    const toast = document.createElement("div")
    toast.className = `toast toast-${type}`

    const icon = this.getIcon(type)

    toast.innerHTML = `
      ${icon}
      <div class="toast-content">
        <div class="toast-message">${message}</div>
      </div>
      ${dismissible ? '<button class="toast-close" aria-label="Close">&times;</button>' : ""}
    `

    this.container.appendChild(toast)
    this.toasts.push(toast)

    // Trigger animation
    setTimeout(() => {
      toast.classList.add("show")
    }, 10)

    // Handle close button
    if (dismissible) {
      const closeBtn = toast.querySelector(".toast-close")
      closeBtn.addEventListener("click", () => this.dismiss(toast))
    }

    // Auto dismiss
    if (duration > 0) {
      setTimeout(() => {
        this.dismiss(toast)
      }, duration)
    }

    return toast
  }

  dismiss(toast) {
    toast.classList.remove("show")
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast)
      }
      this.toasts = this.toasts.filter((t) => t !== toast)
    }, 300)
  }

  getIcon(type) {
    const icons = {
      success:
        '<svg class="toast-icon" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>',
      error:
        '<svg class="toast-icon" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/></svg>',
      warning:
        '<svg class="toast-icon" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>',
      info: '<svg class="toast-icon" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/></svg>',
    }
    return icons[type] || icons.info
  }

  success(message, options = {}) {
    return this.show({ ...options, message, type: "success" })
  }

  error(message, options = {}) {
    return this.show({ ...options, message, type: "error" })
  }

  warning(message, options = {}) {
    return this.show({ ...options, message, type: "warning" })
  }

  info(message, options = {}) {
    return this.show({ ...options, message, type: "info" })
  }
}

// Create global toast instance
const nexToast = new NexToast()

// Export for module usage
if (typeof module !== "undefined" && module.exports) {
  module.exports = NexToast
}
