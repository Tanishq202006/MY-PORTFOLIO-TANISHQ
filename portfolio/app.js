/**
 * Portfolio Navigation and Interaction Module
 * Handles section switching and form submissions
 */

/**
 * Show specified section and hide others
 * @param {string} sectionId - The ID of the section to display
 */
function showSection(sectionId) {
    const sections = document.querySelectorAll("section");

    // Hide all sections and show the selected one
    sections.forEach(section => {
        if (section.id === sectionId) {
            section.classList.remove("hidden-section");
            section.style.display = "block";
            // Add animation class
            section.classList.add("fade-in");
        } else {
            section.classList.add("hidden-section");
            section.style.display = "none";
            section.classList.remove("fade-in");
        }
    });

    // Scroll to top smoothly
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Update active navigation link
    updateActiveNav(sectionId);
}

/**
 * Update the active navigation link styling
 * @param {string} sectionId - The currently active section ID
 */
function updateActiveNav(sectionId) {
    const navLinks = document.querySelectorAll(".nav-link");
    
    navLinks.forEach(link => {
        link.classList.remove("active");
        
        // Check if this link corresponds to the current section
        const linkText = link.textContent.toLowerCase();
        if (linkText === sectionId) {
            link.classList.add("active");
        }
    });
}

/**
 * Handle contact form submission
 */
function handleFormSubmit(event) {
    if (event) {
        event.preventDefault();
    }

    const form = document.getElementById("contactForm");
    if (!form) return;

    const formData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    };

    // Validate form data
    if (!validateFormData(formData)) {
        alert("Please fill in all required fields.");
        return;
    }

    // Log form submission (in production, this would send to a server)
    console.log("Form submitted:", formData);
    
    // Reset form
    form.reset();
    
    // Show success message
    showNotification("Message sent successfully! I'll get back to you soon.", "success");
}

/**
 * Validate contact form data
 * @param {object} formData - The form data to validate
 * @returns {boolean} - Whether the form data is valid
 */
function validateFormData(formData) {
    if (!formData.name.trim() || !formData.email.trim() || 
        !formData.subject.trim() || !formData.message.trim()) {
        return false;
    }

    // Simple email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email)) {
        alert("Please enter a valid email address.");
        return false;
    }

    return true;
}

/**
 * Show a notification message
 * @param {string} message - The message to display
 * @param {string} type - The type of notification ('success', 'error', 'info')
 */
function showNotification(message, type = "info") {
    const notification = document.createElement("div");
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.add("fade-out");
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

/**
 * Initialize the portfolio application
 */
function initPortfolio() {
    // Set home section as default
    showSection("home");

    // Attach form submission handler if contact form exists
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", handleFormSubmit);
    }

    // Add smooth scroll behavior
    document.addEventListener("DOMContentLoaded", () => {
        console.log("Portfolio loaded successfully");
    });
}

// Initialize on page load
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPortfolio);
} else {
    initPortfolio();
}