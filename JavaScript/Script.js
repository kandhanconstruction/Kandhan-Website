// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('nav ul');

if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('show');
    });
}

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            if (navMenu && navMenu.classList.contains('show')) {
                navMenu.classList.remove('show');
            }
        }
    });
});

// Add scroll effect to header
window.addEventListener('scroll', function () {
    const header = document.querySelector('header');
    if (header) {
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    }
});

// Carousel Functionality
const carouselInner = document.querySelector('.carousel-inner');
const carouselSlides = document.querySelectorAll('.carousel-slide');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
const indicators = document.querySelectorAll('.carousel-indicator');

let currentSlide = 0;
let carouselInterval;
const totalSlides = carouselSlides.length;

// Function to update carousel position
function updateCarousel() {
    if (carouselInner) {
        carouselInner.style.transform = `translateX(-${currentSlide * 20}%)`;
    }

    // Update indicators
    indicators.forEach((indicator, index) => {
        if (index === currentSlide) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}

// Next slide function
function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateCarousel();
}

// Previous slide function
function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateCarousel();
}

// Event listeners for buttons
if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
}

// Event listeners for indicators
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        currentSlide = index;
        updateCarousel();
    });
});

// Auto-advance carousel
if (carouselSlides.length > 0) {
    carouselInterval = setInterval(nextSlide, 5000);
}

// Pause auto-advance on hover
const carousel = document.querySelector('.carousel');
if (carousel) {
    carousel.addEventListener('mouseenter', () => {
        clearInterval(carouselInterval);
    });

    carousel.addEventListener('mouseleave', () => {
        carouselInterval = setInterval(nextSlide, 5000);
    });
}

// Project Modal Functionality - Enhanced for mobile
const projectCards = document.querySelectorAll('.project-card');
const modals = document.querySelectorAll('.modal');
const closeButtons = document.querySelectorAll('.close-modal');

// Open modal when project card is clicked/tapped
projectCards.forEach(card => {
    card.addEventListener('click', (e) => {
        // Prevent event bubbling if needed
        e.stopPropagation();

        const projectId = card.getAttribute('data-project');
        const modal = document.getElementById(`project-modal-${projectId}`);
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent scrolling

            // Add a class to body to prevent scrolling on iOS
            document.body.classList.add('modal-open');
        }
    });
});

// Close modal when close button is clicked
closeButtons.forEach(button => {
    button.addEventListener('click', () => {
        const modal = button.closest('.modal');
        closeModal(modal);
    });
});

// Close modal when clicking outside the modal content
window.addEventListener('click', (e) => {
    modals.forEach(modal => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        modals.forEach(modal => {
            if (modal.style.display === 'block') {
                closeModal(modal);
            }
        });
    }
});

// Function to close modal
function closeModal(modal) {
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
        document.body.classList.remove('modal-open');
    }
}

// Prevent modal from closing when clicking inside modal content
modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
        e.stopPropagation();
    });
});

// Contact Form Submission - Formspree first, EmailJS as fallback
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submit-btn');
const formMessage = document.getElementById('form-message');

if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        // Disable submit button and show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending...';

        // Get form data
        const formData = new FormData(this);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            service: formData.get('service'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };

        try {
            // Try Formspree first
            const response = await fetch('https://formspree.io/f/mrbypaze', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                showFormMessage('Thank you for your message! We will get back to you soon.', 'success');
                this.reset();
            } else {
                throw new Error('Formspree submission failed');
            }

        } catch (error) {
            console.error('Formspree submission failed:', error);

            // Fallback: Use EmailJS if Formspree fails
            try {
                // Ensure EmailJS is loaded
                if (!window.emailjs) {
                    await loadEmailJS();
                }

                const serviceID = 'service_f32ael4';
                const templateID = 'template_vjgxi7r';
                const userID = 'JPFSp6LqYrId3_8sd';

                // Send email using EmailJS
                await emailjs.send(serviceID, templateID, {
                    from_name: data.name,
                    from_email: data.email,
                    phone: data.phone,
                    service: data.service,
                    subject: data.subject,
                    message: data.message,
                    to_email: 'kandhan.cc@gmail.com'
                }, userID);

                // Show success message
                showFormMessage('Thank you for your message! We will get back to you soon.', 'success');
                this.reset();

            } catch (emailjsError) {
                console.error('EmailJS fallback also failed:', emailjsError);
                showFormMessage('Sorry, there was an error sending your message. Please try again later or contact us directly at kandhan.cc@gmail.com.', 'error');
            }
        } finally {
            // Re-enable submit button
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Send Message';
        }
    });
}

// Helper function to show form messages
function showFormMessage(message, type) {
    if (formMessage) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';

        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
}

// Load EmailJS library dynamically
function loadEmailJS() {
    return new Promise((resolve, reject) => {
        if (window.emailjs) {
            resolve();
            return;
        }

        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';
        script.onload = () => {
            // Initialize EmailJS with your public key
            emailjs.init('JPFSp6LqYrId3_8sd');
            resolve();
        };
        script.onerror = reject;
        document.head.appendChild(script);
    });
}

// Load EmailJS when the page loads (for fallback)
window.addEventListener('DOMContentLoaded', () => {
    // We'll load EmailJS in the background but won't use it unless Formspree fails
    loadEmailJS().catch(error => {
        console.log('EmailJS failed to load, will only use Formspree');
    });
});