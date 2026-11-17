
// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking navigation link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// FAQ Accordion
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {
    question.addEventListener("click", () => {
        const currentItem = question.parentElement;
        const isActive = currentItem.classList.contains("active");

        document.querySelectorAll(".faq-item").forEach(item => {
            item.classList.remove("active");
            item.querySelector("span").textContent = "+";
        });

        if (!isActive) {
            currentItem.classList.add("active");
            question.querySelector("span").textContent = "−";
        }
    });
});

// Pricing Plan Selection
const bookButtons = document.querySelectorAll(".book-btn");
const planSelect = document.getElementById("plan");

bookButtons.forEach(button => {
    button.addEventListener("click", () => {
        planSelect.value = button.dataset.plan;

        document.getElementById("contact").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Contact Form Validation and Demo Submission
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const dogName = document.getElementById("dogName").value.trim();
    const plan = document.getElementById("plan").value;
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !dogName || !plan || !message) {
        formMessage.style.color = "red";
        formMessage.textContent = "Please fill in all fields.";
        return;
    }

    if (!emailPattern.test(email)) {
        formMessage.style.color = "red";
        formMessage.textContent = "Please enter a valid email address.";
        return;
    }

    formMessage.style.color = "green";
    formMessage.textContent =
        `Thank you ${name}! Your demo booking request for ${dogName} has been received.`;

    contactForm.reset();
});

// Back to Top Button
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
