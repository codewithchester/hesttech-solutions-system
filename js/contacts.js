// Contact form validation and handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const faqItems = document.querySelectorAll('.faq-item');

    // Contact form validation
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            if (validateForm()) {
                // Simulate form submission
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;

                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                submitBtn.disabled = true;

                // Simulate API call
                setTimeout(() => {
                    // Show success message
                    showMessage('Thank you! Your message has been sent successfully.', 'success');

                    // Reset form
                    contactForm.reset();
                    clearErrors();

                    // Restore button
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;

                    // Show confirmation popup
                    setTimeout(() => {
                        showPopup('confirmation', {
                            title: 'Message Received!',
                            content: 'We\'ll get back to you within 24 hours. Thank you for contacting TechSolutions.',
                            type: 'success'
                        });
                    }, 500);

                }, 1500);
            }
        });

        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });

            input.addEventListener('input', function() {
                clearError(this.id + 'Error');
            });
        });
    }

    // FAQ toggle functionality
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.addEventListener('click', () => {
                // Close other FAQ items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });

                // Toggle current item
                item.classList.toggle('active');
            });
        });
    }
});

// Form validation functions
function validateForm() {
    let isValid = true;

    // Validate name
    const name = document.getElementById('name');
    if (!validateField(name)) isValid = false;

    // Validate email
    const email = document.getElementById('email');
    if (!validateField(email)) isValid = false;

    // Validate subject
    const subject = document.getElementById('subject');
    if (!validateField(subject)) isValid = false;

    // Validate message
    const message = document.getElementById('message');
    if (!validateField(message)) isValid = false;

    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const errorId = field.id + 'Error';
    const errorElement = document.getElementById(errorId);

    // Clear previous error
    clearError(errorId);

    // Check if required field is empty
    if (field.hasAttribute('required') && value === '') {
        showError(errorId, 'This field is required');
        field.style.borderColor = '#f44336';
        return false;
    }

    // Email validation
    if (field.type === 'email' && value !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showError(errorId, 'Please enter a valid email address');
            field.style.borderColor = '#f44336';
            return false;
        }
    }

    // Phone validation (optional)
    if (field.type === 'tel' && value !== '') {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
            showError(errorId, 'Please enter a valid phone number');
            field.style.borderColor = '#f44336';
            return false;
        }
    }

    // Success state
    field.style.borderColor = '#4CAF50';
    return true;
}

function showError(errorId, message) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearError(errorId) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = '';
    }
}

function clearErrors() {
    const errors = document.querySelectorAll('.error-message');
    errors.forEach(error => error.textContent = '');

    const inputs = document.querySelectorAll('#contactForm input, #contactForm select, #contactForm textarea');
    inputs.forEach(input => input.style.borderColor = '#ddd');
}