// Scrolling text functionality (for Requirement 5)
class ScrollingText {
    constructor() {
        this.marquee = document.getElementById('scrolling-text');
        this.messages = [
            "🎓 INF 313 Final Project Presentation | Group 10 | TechSolutions Inc.",
            "🌟 Special Offer: 20% discount on all IT services for new clients!",
            "📢 Important: System maintenance scheduled for Saturday, 10 PM - 2 AM",
            "👥 Now hiring: Senior Developers and Database Administrators",
            "🏆 Winner: Best IT Solutions Company 2024 - Tech Excellence Awards"
        ];
        this.currentMessageIndex = 0;

        if (this.marquee) {
            this.init();
        }
    }

    init() {
        // Set initial message
        this.updateMessage();

        // Change message every 10 seconds
        setInterval(() => {
            this.changeMessage();
        }, 10000);

        // Add hover pause functionality
        this.marquee.addEventListener('mouseenter', () => {
            this.marquee.stop();
        });

        this.marquee.addEventListener('mouseleave', () => {
            this.marquee.start();
        });

        // Add click to change message
        this.marquee.style.cursor = 'pointer';
        this.marquee.addEventListener('click', () => {
            this.changeMessage();
        });
    }

    changeMessage() {
        this.currentMessageIndex = (this.currentMessageIndex + 1) % this.messages.length;
        this.updateMessage();
    }

    updateMessage() {
        this.marquee.innerHTML = this.messages[this.currentMessageIndex];

        // Add visual effect
        this.marquee.style.transition = 'opacity 0.5s';
        this.marquee.style.opacity = '0.7';

        setTimeout(() => {
            this.marquee.style.opacity = '1';
        }, 500);
    }
}

// Initialize scrolling text
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('scrolling-text')) {
        new ScrollingText();
    }
});