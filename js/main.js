// Main JavaScript file for common functionality

// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.navbar')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // Initialize system
    initializeSystem();
});

// Initialize the information system
function initializeSystem() {
    console.log('TechSolutions Information System Initialized');

    // Initialize databases if they don't exist
    initializeDatabases();

    // Set current year in footer
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
}

// Database initialization
function initializeDatabases() {
    // Check if company database exists
    if (!localStorage.getItem('companyDatabase')) {
        const initialCompanyData = [{
                id: 1,
                department: 'IT Support',
                manager: 'John Smith',
                employees: 15,
                budget: 500000,
                location: 'Main Office'
            },
            {
                id: 2,
                department: 'Software Development',
                manager: 'Sarah Johnson',
                employees: 25,
                budget: 1200000,
                location: 'Tech Hub'
            }
        ];
        localStorage.setItem('companyDatabase', JSON.stringify(initialCompanyData));
    }

    // Check if products database exists
    if (!localStorage.getItem('productsDatabase')) {
        const initialProductsData = [{
                id: 1,
                name: 'Business CRM System',
                category: 'Software',
                price: 4999,
                stock: 10,
                description: 'Complete customer relationship management solution'
            },
            {
                id: 2,
                name: 'Cloud Storage Package',
                category: 'Service',
                price: 299,
                stock: 50,
                description: 'Secure cloud storage with 1TB capacity'
            }
        ];
        localStorage.setItem('productsDatabase', JSON.stringify(initialProductsData));
    }

    // Check if users database exists
    if (!localStorage.getItem('usersDatabase')) {
        const initialUsers = [{
            id: 1,
            username: 'admin',
            email: 'admin@techsolutions.com',
            password: 'admin123',
            role: 'admin'
        }];
        localStorage.setItem('usersDatabase', JSON.stringify(initialUsers));
    }
}

// Utility function for showing messages
function showMessage(message, type = 'info') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        border-radius: 5px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(messageDiv);

    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(messageDiv);
        }, 300);
    }, 3000);
}

// Add CSS animations for messages
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);