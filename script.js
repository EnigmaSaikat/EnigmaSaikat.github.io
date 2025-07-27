// Theme Toggle Functionality
const themeBtn = document.getElementById("theme-btn")
const body = document.body

// Check for saved theme preference or default to 'light'
const currentTheme = localStorage.getItem("theme") || "light"
body.setAttribute("data-theme", currentTheme)

// Update theme button icon
function updateThemeIcon(theme) {
  const icon = themeBtn.querySelector("i")
  if (theme === "dark") {
    icon.className = "fas fa-sun"
  } else {
    icon.className = "fas fa-moon"
  }
}

// Initialize theme icon
updateThemeIcon(currentTheme)

// Theme toggle event listener
themeBtn.addEventListener("click", () => {
  const currentTheme = body.getAttribute("data-theme")
  const newTheme = currentTheme === "dark" ? "light" : "dark"

  body.setAttribute("data-theme", newTheme)
  localStorage.setItem("theme", newTheme)
  updateThemeIcon(newTheme)
})

// Smooth scrolling for navigation links (updated for no navbar)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible")
    }
  })
}, observerOptions)

// Add fade-in class to elements and observe them
const animateElements = document.querySelectorAll(
  ".timeline-item, .skill-category, .achievement-card, .education-item, .contact-item, .project-card, .certificate-card",
)
animateElements.forEach((el) => {
  el.classList.add("fade-in")
  observer.observe(el)
})

// Skill bars animation
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const skillBars = entry.target.querySelectorAll(".skill-progress")
        skillBars.forEach((bar) => {
          const width = bar.getAttribute("data-width")
          setTimeout(() => {
            bar.style.width = width
          }, 200)
        })
      }
    })
  },
  { threshold: 0.5 },
)

document.querySelectorAll(".skill-category").forEach((category) => {
  skillObserver.observe(category)
})

// Achievement progress bars animation
const achievementObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const progressBars = entry.target.querySelectorAll(".progress-bar")
        progressBars.forEach((bar) => {
          const width = bar.getAttribute("data-width")
          setTimeout(() => {
            bar.style.width = width
          }, 300)
        })
      }
    })
  },
  { threshold: 0.5 },
)

document.querySelectorAll(".achievement-card").forEach((card) => {
  achievementObserver.observe(card)
})

// Typing animation for hero text
function typeWriter(element, text, speed = 100) {
  let i = 0
  element.innerHTML = ""

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i)
      i++
      setTimeout(type, speed)
    }
  }

  type()
}

// Initialize typing animation when page loads
window.addEventListener("load", () => {
  const typingElement = document.querySelector(".typing-text")
  if (typingElement) {
    typeWriter(typingElement, "Saikat Das", 150)
  }
})

// Parallax effect for hero section
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const hero = document.querySelector(".hero")
  const rate = scrolled * -0.3

  if (hero) {
    hero.style.transform = `translateY(${rate}px)`
  }
})

// Counter animation for stats and metrics
function animateCounter(element, target, duration = 2000) {
  let start = 0
  const increment = target / (duration / 16)

  function updateCounter() {
    start += increment
    if (start < target) {
      element.textContent =
        Math.floor(start) + (target.toString().includes("+") ? "+" : "") + (target.toString().includes("%") ? "%" : "")
      requestAnimationFrame(updateCounter)
    } else {
      element.textContent = target
    }
  }

  updateCounter()
}

// Animate counters when they come into view
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counters = entry.target.querySelectorAll(".stat-number, .metric-value")
        counters.forEach((counter) => {
          const target = counter.textContent
          const numericValue = Number.parseInt(target.replace(/[^0-9]/g, ""))

          if (numericValue > 0) {
            animateCounter(counter, target, 1500)
          }
        })
        counterObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.5 },
)

// Observe hero stats and project metrics
document.querySelectorAll(".hero-stats, .project-card").forEach((item) => {
  counterObserver.observe(item)
})

// Enhanced staggered animations for grids
const staggerObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const cards = entry.target.querySelectorAll(".project-card, .certificate-card, .skill-category")
        cards.forEach((card, index) => {
          setTimeout(() => {
            card.classList.add("visible")
          }, index * 150)
        })
        staggerObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.1 },
)

// Observe grid containers
document.querySelectorAll(".projects-grid, .certificates-grid, .skills-grid").forEach((grid) => {
  staggerObserver.observe(grid)
})

// Floating shapes animation
function createFloatingAnimation() {
  const shapes = document.querySelectorAll(".shape")

  shapes.forEach((shape, index) => {
    const randomDelay = Math.random() * 2
    const randomDuration = 4 + Math.random() * 4

    shape.style.animationDelay = `${randomDelay}s`
    shape.style.animationDuration = `${randomDuration}s`
  })
}

// Initialize floating shapes
window.addEventListener("load", createFloatingAnimation)

// Enhanced page load animation
window.addEventListener("load", () => {
  document.body.classList.add("loaded")

  // Animate hero elements with stagger
  setTimeout(() => {
    document.querySelector(".hero-badge").style.opacity = "1"
    document.querySelector(".hero-badge").style.transform = "translateX(0)"
  }, 200)

  setTimeout(() => {
    document.querySelector(".hero-content").style.opacity = "1"
    document.querySelector(".hero-content").style.transform = "translateY(0)"
  }, 400)

  setTimeout(() => {
    document.querySelector(".hero-image").style.opacity = "1"
    document.querySelector(".hero-image").style.transform = "translateX(0)"
  }, 600)
})

// Add smooth hover effects to interactive elements
document.querySelectorAll(".btn, .contact-link").forEach((element) => {
  element.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-2px)"
  })

  element.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0)"
  })
})

// Add ripple effect to buttons
function createRipple(event) {
  const button = event.currentTarget
  const circle = document.createElement("span")
  const diameter = Math.max(button.clientWidth, button.clientHeight)
  const radius = diameter / 2

  circle.style.width = circle.style.height = `${diameter}px`
  circle.style.left = `${event.clientX - button.offsetLeft - radius}px`
  circle.style.top = `${event.clientY - button.offsetTop - radius}px`
  circle.classList.add("ripple")

  const ripple = button.getElementsByClassName("ripple")[0]
  if (ripple) {
    ripple.remove()
  }

  button.appendChild(circle)
}

// Add ripple effect to buttons
document.querySelectorAll(".btn").forEach((button) => {
  button.addEventListener("click", createRipple)
})

// Add CSS for ripple effect
const style = document.createElement("style")
style.textContent = `
  .btn {
    position: relative;
    overflow: hidden;
  }
  
  .ripple {
    position: absolute;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.6);
    transform: scale(0);
    animation: ripple-animation 0.6s linear;
    pointer-events: none;
  }
  
  @keyframes ripple-animation {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`
document.head.appendChild(style)

// Smooth scroll progress indicator
function updateScrollProgress() {
  const scrollTop = window.pageYOffset
  const docHeight = document.body.offsetHeight - window.innerHeight
  const scrollPercent = (scrollTop / docHeight) * 100

  // You can add a progress bar here if needed
  document.documentElement.style.setProperty("--scroll-progress", `${scrollPercent}%`)
}

window.addEventListener("scroll", updateScrollProgress)

// Initialize all animations and effects
document.addEventListener("DOMContentLoaded", () => {
  // Add initial animation classes
  document.querySelectorAll(".hero-content, .hero-image").forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = el.classList.contains("hero-content") ? "translateY(30px)" : "translateX(30px)"
    el.style.transition = "all 0.8s ease"
  })
})
