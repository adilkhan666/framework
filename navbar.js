/**
 * Navbar Component
 * JavaScript functionality for responsive navigation
 */

class NexNavbar {
  constructor(element) {
    this.navbar = element
    this.toggle = this.navbar.querySelector(".navbar-toggle")
    this.nav = this.navbar.querySelector(".navbar-nav")
    this.isOpen = false
    this.init()
  }

  init() {
    if (!this.toggle || !this.nav) return

    this.toggle.addEventListener("click", () => {
      this.toggleMenu()
    })

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (this.isOpen && !this.navbar.contains(e.target)) {
        this.closeMenu()
      }
    })

    // Close menu on escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.isOpen) {
        this.closeMenu()
      }
    })

    // Close menu when window is resized to desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth > 768 && this.isOpen) {
        this.closeMenu()
      }
    })
  }

  toggleMenu() {
    if (this.isOpen) {
      this.closeMenu()
    } else {
      this.openMenu()
    }
  }

  openMenu() {
    this.nav.classList.add("show")
    this.toggle.setAttribute("aria-expanded", "true")
    this.isOpen = true
  }

  closeMenu() {
    this.nav.classList.remove("show")
    this.toggle.setAttribute("aria-expanded", "false")
    this.isOpen = false
  }
}

// Initialize all navbars
document.addEventListener("DOMContentLoaded", () => {
  const navbars = document.querySelectorAll(".navbar")
  navbars.forEach((navbar) => {
    const instance = new NexNavbar(navbar)
    navbar._nexNavbar = instance
  })
})

// Export for module usage
if (typeof module !== "undefined" && module.exports) {
  module.exports = NexNavbar
}
