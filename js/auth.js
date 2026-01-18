// Authentication functionality for login and registration
document.addEventListener('DOMContentLoaded', function() {
    // Password visibility toggle
    const toggleButtons = document.querySelectorAll('.toggle-password');
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            const icon = this.querySelector('i');

            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });

    // Login form handling
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            if (validateLoginForm()) {
                const username = document.getElementById('loginUsername').value;
                const password = document.getElementById('loginPassword').value;
                const rememberMe = document.getElementById('rememberMe').checked;

                // Simulate login process
                simulateLogin(username, password, rememberMe);
            }
        });

        // Add real-time validation
        const loginInputs = loginForm.querySelectorAll('input[required]');
        loginInputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateLoginField(this);
            });
        });
    }

    // Registration form handling
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();

            if (validateRegisterForm()) {
                const userData = {
                    fullName: document.getElementById('fullName').value,
                    email: document.getElementById('registerEmail').value,
                    username: document.getElementById('registerUsername').value,
                    password: document.getElementById('registerPassword').value,
                    role: document.getElementById('userRole').value
                };

                // Simulate registration process
                simulateRegistration(userData);
            }
        });

        // Password strength checker
        const passwordInput = document.getElementById('registerPassword');
        if (passwordInput) {
            passwordInput.addEventListener('input', function() {
                checkPasswordStrength(this.value);
            });
        }

        // Confirm password validation
        const confirmPassword = document.getElementById('confirmPassword');
        if (confirmPassword) {
            confirmPassword.addEventListener('input', function() {
                validatePasswordMatch();
            });
        }
    }

    // Forgot password functionality
    const forgotPasswordLink = document.querySelector('.forgot-password');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            showForgotPasswordModal();
        });
    }
});

// Login validation
function validateLoginForm() {
    let isValid = true;

    const username = document.getElementById('loginUsername');
    if (!validateLoginField(username)) isValid = false;

    const password = document.getElementById('loginPassword');
    if (!validateLoginField(password)) isValid = false;

    return isValid;
}

function validateLoginField(field) {
    const value = field.value.trim();
    const errorId = field.id + 'Error';

    clearError(errorId);

    if (value === '') {
        showError(errorId, 'This field is required');
        return false;
    }

    return true;
}

// Registration validation
function validateRegisterForm() {
    let isValid = true;

    // Validate all fields
    const fields = ['fullName', 'registerEmail', 'registerUsername', 'registerPassword', 'confirmPassword', 'userRole'];
    fields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!validateRegisterField(field)) isValid = false;
    });

    // Check password match
    if (!validatePasswordMatch()) isValid = false;

    // Check terms agreement
    const agreeTerms = document.getElementById('agreeTerms');
    if (!agreeTerms.checked) {
        showError('termsError', 'You must agree to the terms and conditions');
        isValid = false;
    } else {
        clearError('termsError');
    }

    return isValid;
}

function validateRegisterField(field) {
    const value = field.value.trim();
    const errorId = field.id + 'Error';

    clearError(errorId);

    if (field.hasAttribute('required') && value === '') {
        showError(errorId, 'This field is required');
        return false;
    }

    // Email validation
    if (field.type === 'email' && value !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showError(errorId, 'Please enter a valid email address');
            return false;
        }

        // Check if email already exists
        if (checkUserExists('email', value)) {
            showError(errorId, 'This email is already registered');
            return false;
        }
    }

    // Username validation
    if (field.id === 'registerUsername' && value !== '') {
        const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
        if (!usernameRegex.test(value)) {
            showError(errorId, 'Username must be 3-20 characters (letters, numbers, underscore only)');
            return false;
        }

        // Check if username already exists
        if (checkUserExists('username', value)) {
            showError(errorId, 'This username is already taken');
            return false;
        }
    }

    return true;
}

function validatePasswordMatch() {
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const errorId = 'confirmPasswordError';

    clearError(errorId);

    if (confirmPassword === '') {
        showError(errorId, 'Please confirm your password');
        return false;
    }

    if (password !== confirmPassword) {
        showError(errorId, 'Passwords do not match');
        return false;
    }

    return true;
}

// Password strength checker
function checkPasswordStrength(password) {
    const strengthBar = document.getElementById('passwordStrength');
    const strengthText = document.getElementById('strengthText');

    if (!strengthBar || !strengthText) return;

    let strength = 0;
    let text = 'Very Weak';
    let color = '#f44336';
    let width = '20%';

    // Check password criteria
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;

    // Update based on strength
    switch (strength) {
        case 1:
            width = '20%';
            color = '#f44336';
            text = 'Very Weak';
            break;
        case 2:
            width = '40%';
            color = '#ff9800';
            text = 'Weak';
            break;
        case 3:
            width = '60%';
            color = '#ffc107';
            text = 'Fair';
            break;
        case 4:
            width = '80%';
            color = '#8bc34a';
            text = 'Good';
            break;
        case 5:
            width = '100%';
            color = '#4caf50';
            text = 'Strong';
            break;
    }

    strengthBar.style.width = width;
    strengthBar.style.background = color;
    strengthText.textContent = text;
    strengthText.style.color = color;
}

// Check if user exists
function checkUserExists(field, value) {
    const users = JSON.parse(localStorage.getItem('usersDatabase') || '[]');
    return users.some(user => user[field] === value);
}

// Simulate login process
function simulateLogin(username, password, rememberMe) {
    const submitBtn = document.querySelector('#loginForm button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
    submitBtn.disabled = true;

    // Simulate API call delay
    setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('usersDatabase') || '[]');
        const user = users.find(u =>
            (u.username === username || u.email === username) &&
            u.password === password
        );

        if (user) {
            // Store user session
            sessionStorage.setItem('currentUser', JSON.stringify({
                id: user.id,
                username: user.username,
                role: user.role
            }));

            if (rememberMe) {
                localStorage.setItem('rememberedUser', user.username);
            }

            showMessage('Login successful! Redirecting to dashboard...', 'success');

            // Redirect to dashboard after delay
            setTimeout(() => {
                window.location.href = '../dashboard/company-db.html';
            }, 1500);
        } else {
            showMessage('Invalid username or password', 'error');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }, 1500);
}

// Simulate registration process
function simulateRegistration(userData) {
    const submitBtn = document.querySelector('#registerForm button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating account...';
    submitBtn.disabled = true;

    setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('usersDatabase') || '[]');

        // Create new user
        const newUser = {
            id: users.length + 1,
            fullName: userData.fullName,
            email: userData.email,
            username: userData.username,
            password: userData.password,
            role: userData.role,
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem('usersDatabase', JSON.stringify(users));

        showMessage('Account created successfully! You can now login.', 'success');

        // Reset form
        document.getElementById('registerForm').reset();
        document.getElementById('passwordStrength').style.width = '0';
        document.getElementById('strengthText').textContent = 'Password strength';

        // Redirect to login page after delay
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);

        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Forgot password modal
function showForgotPasswordModal() {
    const modalHtml = `
        <div class="modal-overlay" id="forgotPasswordModal">
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <h3><i class="fas fa-key"></i> Reset Password</h3>
                <p>Enter your email address to receive a password reset link.</p>
                <div class="form-group">
                    <input type="email" id="resetEmail" placeholder="Enter your email" style="width: 100%;">
                    <div class="error-message" id="resetEmailError"></div>
                </div>
                <button class="btn" id="sendResetLink">
                    <i class="fas fa-paper-plane"></i> Send Reset Link
                </button>
            </div>
        </div>
    `;

    // Add modal to page
    document.body.insertAdjacentHTML('beforeend', modalHtml);

    const modal = document.getElementById('forgotPasswordModal');
    const closeBtn = modal.querySelector('.modal-close');
    const sendBtn = modal.querySelector('#sendResetLink');

    // Show modal with animation
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);

    // Close modal
    closeBtn.addEventListener('click', () => {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.remove();
        }, 300);
    });

    // Send reset link
    sendBtn.addEventListener('click', () => {
        const email = document.getElementById('resetEmail').value;
        const errorElement = document.getElementById('resetEmailError');

        if (!email) {
            errorElement.textContent = 'Please enter your email address';
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errorElement.textContent = 'Please enter a valid email address';
            return;
        }

        // Check if email exists
        const users = JSON.parse(localStorage.getItem('usersDatabase') || '[]');
        const userExists = users.some(user => user.email === email);

        if (!userExists) {
            errorElement.textContent = 'No account found with this email';
            return;
        }

        errorElement.textContent = '';
        sendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        sendBtn.disabled = true;

        // Simulate sending email
        setTimeout(() => {
            showMessage('Password reset link has been sent to your email', 'success');

            modal.style.opacity = '0';
            setTimeout(() => {
                modal.remove();
            }, 300);
        }, 1500);
    });

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.opacity = '0';
            setTimeout(() => {
                modal.remove();
            }, 300);
        }
    });

    // Add modal styles
    const modalStyle = document.createElement('style');
    modalStyle.textContent = `
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.7);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 3000;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .modal-content {
            background: white;
            padding: 30px;
            border-radius: 15px;
            max-width: 400px;
            width: 90%;
            position: relative;
        }
        
        .modal-close {
            position: absolute;
            top: 15px;
            right: 15px;
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #666;
        }
        
        .modal-content h3 {
            color: #1a237e;
            margin-bottom: 15px;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .modal-content p {
            color: #666;
            margin-bottom: 20px;
        }
    `;
    document.head.appendChild(modalStyle);
}

// Utility functions
function showError(errorId, message) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.color = '#f44336';
    }
}

function clearError(errorId) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = '';
    }
}