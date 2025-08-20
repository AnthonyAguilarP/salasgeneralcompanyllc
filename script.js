// Mobile Navigation Toggle
const navToggle = document.getElementById("nav-toggle")
const navMenu = document.getElementById("nav-menu")

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active")
})

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active")
  })
})

// Navbar scroll effect
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar")
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(255, 255, 255, 0.98)"
    navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)"
  } else {
    navbar.style.background = "rgba(255, 255, 255, 0.95)"
    navbar.style.boxShadow = "none"
  }
})

// Carousel Functionality
class Carousel {
  constructor() {
    this.track = document.getElementById("carousel-track")
    this.slides = document.querySelectorAll(".carousel-slide")
    this.nextBtn = document.getElementById("next-btn")
    this.prevBtn = document.getElementById("prev-btn")
    this.indicators = document.querySelectorAll(".indicator")

    this.currentSlide = 0
    this.totalSlides = this.slides.length
    this.isTransitioning = false

    this.init()
  }

  init() {
    // Button event listeners
    this.nextBtn.addEventListener("click", () => this.nextSlide())
    this.prevBtn.addEventListener("click", () => this.prevSlide())

    // Indicator event listeners
    this.indicators.forEach((indicator, index) => {
      indicator.addEventListener("click", () => this.goToSlide(index))
    })

    // Auto-play carousel
    this.startAutoPlay()

    // Pause auto-play on hover
    const carouselContainer = document.querySelector(".carousel-container")
    carouselContainer.addEventListener("mouseenter", () => this.stopAutoPlay())
    carouselContainer.addEventListener("mouseleave", () => this.startAutoPlay())

    // Touch/swipe support
    this.addTouchSupport()
  }

  nextSlide() {
    if (this.isTransitioning) return

    this.currentSlide = (this.currentSlide + 1) % this.totalSlides
    this.updateCarousel()
  }

  prevSlide() {
    if (this.isTransitioning) return

    this.currentSlide = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides
    this.updateCarousel()
  }

  goToSlide(index) {
    if (this.isTransitioning || index === this.currentSlide) return

    this.currentSlide = index
    this.updateCarousel()
  }

  updateCarousel() {
    this.isTransitioning = true

    // Update track position
    const translateX = -this.currentSlide * 100
    this.track.style.transform = `translateX(${translateX}%)`

    // Update indicators
    this.indicators.forEach((indicator, index) => {
      indicator.classList.toggle("active", index === this.currentSlide)
    })

    // Update slide active state
    this.slides.forEach((slide, index) => {
      slide.classList.toggle("active", index === this.currentSlide)
    })

    // Reset transition flag
    setTimeout(() => {
      this.isTransitioning = false
    }, 600)
  }

  startAutoPlay() {
    this.autoPlayInterval = setInterval(() => {
      this.nextSlide()
    }, 5000)
  }

  stopAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval)
    }
  }

  addTouchSupport() {
    let startX = 0
    let endX = 0

    this.track.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX
    })

    this.track.addEventListener("touchend", (e) => {
      endX = e.changedTouches[0].clientX
      this.handleSwipe()
    })

    this.handleSwipe = () => {
      const swipeThreshold = 50
      const diff = startX - endX

      if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
          this.nextSlide()
        } else {
          this.prevSlide()
        }
      }
    }
  }
}

// Initialize carousel when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new Carousel()
})

// Smooth scrolling for CTA button
document.querySelector(".cta-button").addEventListener("click", () => {
  document.getElementById("projects").scrollIntoView({
    behavior: "smooth",
  })
})

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in-up")
    }
  })
}, observerOptions)

// Observe elements for animation
document.addEventListener("DOMContentLoaded", () => {
  const animateElements = document.querySelectorAll(".service-card, .stat-item, .section-header")
  animateElements.forEach((el) => observer.observe(el))
})

// Counter animation for stats
const animateCounters = () => {
  const counters = document.querySelectorAll(".stat-number")

  counters.forEach((counter) => {
    const target = Number.parseInt(counter.textContent.replace(/\D/g, ""))
    const duration = 2000
    const step = target / (duration / 16)
    let current = 0

    const updateCounter = () => {
      current += step
      if (current < target) {
        counter.textContent = Math.floor(current) + (counter.textContent.includes("%") ? "%" : "+")
        requestAnimationFrame(updateCounter)
      } else {
        counter.textContent = target + (counter.textContent.includes("%") ? "%" : "+")
      }
    }

    updateCounter()
  })
}

// Trigger counter animation when about section is visible
const aboutSection = document.querySelector(".about-section")
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounters()
        counterObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.5 },
)

if (aboutSection) {
  counterObserver.observe(aboutSection)
}

// Parallax effect for hero section
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const hero = document.querySelector(".hero")
  const rate = scrolled * -0.5

  if (hero) {
    hero.style.transform = `translateY(${rate}px)`
  }
})

// Loading screen (optional)
window.addEventListener("load", () => {
  document.body.classList.add("loaded")
})

console.log("[v0] Elite Construction website loaded successfully")
