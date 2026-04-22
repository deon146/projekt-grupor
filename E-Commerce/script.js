document.addEventListener('DOMContentLoaded', () => {
  
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 14, 20, 0.95)';
            navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
            navbar.style.padding = '0.8rem 5%';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.05)';
            navbar.style.borderBottom = 'none';
            navbar.style.padding = '1.5rem 5%';
        }
    });

    
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);


    const hiddenElements = document.querySelectorAll('.page-section, .room-card, .activity-item');
    hiddenElements.forEach(el => {
        el.classList.add('reveal-on-scroll');
        observer.observe(el);
    });

    
    const bookingButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
    bookingButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (btn.getAttribute('href') === '#') {
                e.preventDefault();
                const originalText = btn.innerText;
                btn.innerText = 'Added to Cart!';
                btn.style.background = '#2ecc71';
                
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = '';
                }, 2000);
            }
        });
    });
});