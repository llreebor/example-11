// Mobile menu & submenu
function toggleMobileMenu() {
	const menu = document.querySelector("#mobile-menu")
	const burger = document.querySelector("#burger")
	const body = document.querySelector("body")

	if (!menu) return

	burger.addEventListener("click", () => {
		burger.classList.toggle("active")
		menu.classList.toggle("open")
		body.classList.toggle("overflow-hidden")
	})

	menu.addEventListener("click", (e) => {
		if (e.target.classList.contains("mobile-menu")) {
			menu.classList.remove("open")
			burger.classList.remove("active")
			body.classList.remove("overflow-hidden")
		}
	})

	// Вот тут мы ставим брейкпоинт навбара
	window.addEventListener("resize", () => {
		if (window.innerWidth > 991.98) {
			menu.classList.remove("open")
			burger.classList.remove("active")
			body.classList.remove("overflow-hidden")
		}
	})

	// Handle clicks on all links within topMenu and submenus
	const allMenuLinks = document.querySelectorAll(".mobile-menu a")

	allMenuLinks.forEach((link) => {
		link.addEventListener("click", (e) => {
			// Allow default behavior (navigation) if href is valid
			const href = link.getAttribute("href")
			if (href && href !== "#") {
				menu.classList.remove("open")
				burger.classList.remove("active")
				body.classList.remove("overflow-hidden")
				// Navigation will happen automatically unless prevented
			}
		})
	})
}
toggleMobileMenu()

function toggleMobileSubmenu() {
	const submenuTriggers = document.querySelectorAll(".with-submenu")

	if (!submenuTriggers.length) return

	submenuTriggers.forEach((trigger) => {
		trigger.addEventListener("click", (e) => {
			if (e.target.classList.contains("submenu-trigger")) {
				trigger.classList.toggle("active")
			}
		})
	})
}
toggleMobileSubmenu()

// Language Selects
function initializeAllCustomSelects() {
	// Select all elements with the class 'select-trigger'
	const customSelects = document.querySelectorAll(".select-trigger")

	customSelects.forEach((customSelect) => {
		// Find the related elements within the same select component
		const selectedOption = customSelect.querySelector(
			'[id$="-selected-option"]',
		)
		const customOptions =
			customSelect.parentElement.querySelector('[id$="-options"]')
		const options = customOptions.getElementsByClassName("option")

		// Toggle select open/closed on click
		customSelect.addEventListener("click", (e) => {
			e.stopPropagation() // Prevent event bubbling
			customSelect.classList.toggle("open")
			customOptions.classList.toggle("hidden")
		})

		// Handle option selection
		Array.from(options).forEach((option) => {
			option.addEventListener("click", (e) => {
				e.stopPropagation()
				selectedOption.innerText = option.innerText
				customSelect.classList.remove("open")
				customOptions.classList.add("hidden")
			})
		})

		// Close select when clicking outside
		document.addEventListener("click", (event) => {
			if (
				!customSelect.contains(event.target) &&
				!customOptions.contains(event.target)
			) {
				customSelect.classList.remove("open")
				customOptions.classList.add("hidden")
			}
		})
	})
}
initializeAllCustomSelects()

// Partners Slider
new Swiper(".partners-swiper", {
	// Optional parameters
	loop: true,
	speed: 3000,
	autoplay: {
		delay: 0,
	},
	// Responsive breakpoints
	breakpoints: {
		// when window width is >= 320px
		320: {
			slidesPerView: 3,
			spaceBetween: 40,
		},

		// when window width is >= 640px
		640: {
			slidesPerView: 4,
			spaceBetween: 52,
		},

		// when window width is >= 640px
		1024: {
			slidesPerView: 6,
			spaceBetween: 88,
		},
	},
})

// Tabs
function toggleTabs(tabsId) {
	// Get main element
	const tabs = document.getElementById(tabsId)
	// Get all the tabs triggers and contents
	const tabsTriggers = tabs.querySelectorAll(".tab-trigger")
	const tabsContents = tabs.querySelectorAll(".tab-content")

	// Add a click event listener to each tabs trigger
	tabsTriggers.forEach((trigger, index) => {
		trigger.addEventListener("click", () => {
			// Remove the "active" class from all tabs triggers
			tabsTriggers.forEach((t) => t.classList.remove("active"))
			// Add the "activity" class to the clicked tabs trigger
			trigger.classList.add("active")

			// Hide all tabs contents
			tabsContents.forEach((content) => content.classList.add("hidden"))
			// Show the corresponding tabs content
			tabsContents[index].classList.remove("hidden")
		})
	})
}
// ID of the main tab block
if (document.getElementById("tabs")) {
	toggleTabs("tabs")
}

// FAQ Accordion
function accordion() {
	const items = document.querySelectorAll(".accordion-item")
	const triggers = document.querySelectorAll(".accordion-trigger")
	const contents = document.querySelectorAll(".accordion-content")

	if (!items.length) return

	triggers.forEach((trigger) => {
		if (items[0].classList.contains("active")) {
			contents[0].classList.add("active")
		}
		trigger.addEventListener("click", () => {
			const parent = trigger.parentNode
			if (!parent.classList.contains("active")) {
				// If you want only one to be open at a time, and others to close - UNCOMMENT the code below.
				// Если нужно что бы открывался ТОЛЬКО один, а остальные закрывались - РАСКОММЕНТИРУЙ код ниже
				// items.forEach((item, i) => {
				// 	if (i !== idx && item.classList.contains('active')) {
				// 		item.classList.remove('active')
				// 	}
				// })
				// Open the current accordion item
				// Открыть текущий пункт аккордеона
				parent.classList.add("active")
			} else {
				// Close the current accordion item
				// Закрыть текущий пункт аккордеона
				parent.classList.remove("active")
			}
		})
	})
}
accordion()

new Swiper(".success-stories-swiper", {
	// Optional parameters
	loop: true,
	slidesPerView: 1,
	spaceBetween: 20,
	// If we need pagination
	pagination: {
		el: ".success-stories-swiper-pagination",
		clickable: true,
	},
	// Navigation arrows
	navigation: {
		nextEl: ".success-stories-btn-next",
		prevEl: ".success-stories-btn-prev",
	},
})

// Initialize and manage the toggle switch functionality
function initializeToggleSwitch() {
	// Select the checkbox, background, and labels
	const toggle = document.getElementById("toggle")
	const toggleBg = document.querySelector(".toggle-bg")
	const labels = document.querySelectorAll(".toggle-label")
	const container = document.querySelector(".toggle-container")

	// Function to update the background position and width based on checkbox state
	function updateToggle() {
		// Determine the active label based on checkbox state
		const activeLabel = toggle.checked ? labels[1] : labels[0]
		// Get the width and position of the active label, including padding
		const width = activeLabel.offsetWidth
		const offsetLeft = activeLabel.offsetLeft
		const height = activeLabel.offsetHeight

		// Adjust the background width, height, and position to match the label including padding
		toggleBg.style.width = `${width}px`
		toggleBg.style.height = `${height}px`
		toggleBg.style.transform = `translateX(${offsetLeft}px)`
		toggleBg.style.top = "0"

		// Update the active class based on checkbox state
		labels.forEach((label) => label.classList.remove("active"))
		if (toggle.checked) {
			labels[1].classList.add("active") // Set "Yearly" as active
		} else {
			labels[0].classList.add("active") // Set "Monthly" as active
		}
	}

	// Add event listener for checkbox state changes
	toggle.addEventListener("change", updateToggle)

	// Initialize the background position and text color on page load
	window.addEventListener("load", updateToggle)
	// Update the background position and text color on window resize
	window.addEventListener("resize", updateToggle)
}
initializeToggleSwitch()

// Range Input
function initRangeInput() {
	const range = document.getElementById("range")
	const fill = document.getElementById("range-fill")

	const updateFill = () => {
		const percent = ((range.value - range.min) / (range.max - range.min)) * 100
		fill.style.width = percent + "%"
	}

	range.addEventListener("input", updateFill)
	updateFill() // initialize
}
initRangeInput()
