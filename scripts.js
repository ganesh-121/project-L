// Interactive elements for Lumina Library Landing Page

document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('py-4');
            nav.classList.remove('py-6');
            nav.querySelector('.max-w-7xl').classList.add('bg-slate-900/80');
        } else {
            nav.classList.add('py-6');
            nav.classList.remove('py-4');
            nav.querySelector('.max-w-7xl').classList.remove('bg-slate-900/80');
        }
    });

    // 2. Portal Selection Redirection (Mock)
    const portalCards = document.querySelectorAll('.portal-card');
    portalCards.forEach(card => {
        card.addEventListener('click', () => {
            const portalType = card.querySelector('h3').innerText;
            console.log(`Navigating to ${portalType}...`);
            // In a real app, this would use React Router or window.location
            alert(`${portalType} login will be implemented in the next phase!`);
        });
    });

    // 3. Simple Entrance Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.portal-card, .hero-title, p').forEach(el => {
        observer.observe(el);
    });

    // 4. Mock AI Face Verification UI Feedback
    const aiBanner = document.querySelector('.fa-face-viewfinder').parentElement.parentElement;
    aiBanner.addEventListener('mouseover', () => {
        aiBanner.style.borderColor = 'rgba(16, 185, 129, 0.5)';
        aiBanner.style.boxShadow = '0 0 15px rgba(16, 185, 129, 0.2)';
    });
    
    aiBanner.addEventListener('mouseout', () => {
        aiBanner.style.borderColor = 'rgba(51, 65, 85, 0.5)';
        aiBanner.style.boxShadow = 'none';
    });
});
