// Script for navigation bar
const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    });
}

if (close) {
    close.addEventListener('click', () => {
        nav.classList.remove('active');
    });
}

// Royal Functionality & Animations
document.addEventListener('DOMContentLoaded', () => {
    // Create notification container
    const container = document.createElement('div');
    container.id = 'notification-container';
    container.style.cssText = 'position: fixed; top: 100px; right: 20px; z-index: 10000;';
    document.body.appendChild(container);

    function showNotification(msg) {
        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.innerText = msg;
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }

    // Add to Cart Functionality
    const buyButtons = document.querySelectorAll('.buy-icon, #prodetails button');
    buyButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification('👑 Added to Royal Cart!');
        });
    });

    // Newsletter Functionality
    const newsletterBtn = document.querySelector('#newsletter button');
    if (newsletterBtn) {
        newsletterBtn.addEventListener('click', () => {
            const email = document.querySelector('#newsletter input').value;
            if (email) {
                showNotification('Thank you for joining our Royal Club!');
                document.querySelector('#newsletter input').value = '';
            } else {
                showNotification('Please enter a valid email.');
            }
        });
    }

    // Contact Form Functionality
    const contactForm = document.querySelector('#form-details form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showNotification('Your message has been received, Your Highness!');
            contactForm.reset();
        });
    }

    // Checkout Functionality
    const checkoutBtn = document.querySelector('#subtotal button');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            showNotification('Proceeding to Royal Secure Checkout...');
            setTimeout(() => {
                alert('Thank you for shopping with Ashee Royal! Order Successful.');
                window.location.href = 'index.html';
            }, 1000);
        });
    }
});
