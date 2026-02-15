// Hardcoded credentials
const VALID_USERNAME = 'Sureshabi@1607';
const VALID_PASSWORD = 'AS@160705';

// Form submission handler
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Basic validation
    if (!username || !password) {
        alert('Please fill in all fields! ❤️');
        return;
    }

    // Check credentials
    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
        // Show success message
        alert('Login successful! Welcome with love! 💕');

        // Redirect to your desired web address after login
        // Change the URL below to where you want to redirect
        const redirectUrl = 'https://valentinesgift-lemon.vercel.app/'; // Change this to your desired URL
        
        window.location.href = redirectUrl;
    } else {
        alert('Invalid username or password! Please try again! ❤️');
    }
});

// Optional: Add some interactivity to hearts on click
document.querySelectorAll('.heart').forEach(heart => {
    heart.addEventListener('click', function() {
        this.style.transform = 'scale(1.5)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 300);
    });
});
