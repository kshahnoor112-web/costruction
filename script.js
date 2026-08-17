/* ==========================================================================
   APEX BUILD - Custom JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Menu Toggle Logic
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.style.display === 'none' || mobileMenu.style.display === '';
            mobileMenu.style.display = isHidden ? 'flex' : 'none';
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.style.display = 'none';
            });
        });
    }

    // 2. Project Portfolio Filter Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active state from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            
            // Set active state on clicked button
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filter === 'all' || card.classList.contains(filter)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 3. Live Cost Estimator Calculation
    const typeSelect = document.getElementById('est-type');
    const areaInput = document.getElementById('est-area');
    const gradeSelect = document.getElementById('est-grade');
    const resultDiv = document.getElementById('est-result');

    function calculateCost() {
        if (!typeSelect || !areaInput || !gradeSelect || !resultDiv) return;

        const baseRate = parseFloat(typeSelect.value);
        const area = parseFloat(areaInput.value) || 0;
        const multiplier = parseFloat(gradeSelect.value);

        const total = baseRate * area * multiplier;
        resultDiv.innerText = '$' + total.toLocaleString('en-US');
    }

    if (typeSelect && areaInput && gradeSelect) {
        typeSelect.addEventListener('change', calculateCost);
        areaInput.addEventListener('input', calculateCost);
        gradeSelect.addEventListener('change', calculateCost);
        
        // Initial calculation on page load
        calculateCost();
    }

    // 4. Contact Form Handler
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you! Your project inquiry has been submitted. Our engineering team will reach out shortly.');
            contactForm.reset();
        });
    }

});