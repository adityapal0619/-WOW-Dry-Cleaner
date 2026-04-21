document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('glass-nav', 'py-2');
            nav.classList.remove('py-4');
        } else {
            nav.classList.remove('glass-nav', 'py-2');
            nav.classList.add('py-4');
        }
    });

    // 2. Reveal on Scroll Animation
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

    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => observer.observe(el));

    // 3. Counter Animation
    const counters = document.querySelectorAll('.counter-val');
    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                let count = 0;
                const increment = target / 50;
                const updateCount = () => {
                    if (count < target) {
                        count += increment;
                        entry.target.innerText = Math.ceil(count);
                        setTimeout(updateCount, 20);
                    } else {
                        entry.target.innerText = target + '+';
                    }
                };
                updateCount();
                countObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => countObserver.observe(c));

    // 4. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');
            // Close all others
            faqItems.forEach(i => {
                i.classList.remove('open');
                i.querySelector('.faq-answer').style.maxHeight = null;
            });
            // Toggle current
            if (!isOpen) {
                item.classList.add('open');
                const answer = item.querySelector('.faq-answer');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });

    // 5. Mobile Menu Toggle
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // 6. Form Submission (Simulated)
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Your premium booking request has been received! Our team will contact you shortly.');
            bookingForm.reset();
        });
    }

    // 7. Premium Chatbot Logic
    const chatToggle = document.getElementById('chat-toggle');
    const closeChat = document.getElementById('close-chat');
    const chatWidget = document.getElementById('concierge-chat');

    if (chatToggle && chatWidget) {
        chatToggle.addEventListener('click', () => {
            const isHidden = chatWidget.classList.contains('hidden');
            if (isHidden) {
                chatWidget.classList.remove('hidden');
                setTimeout(() => {
                    chatWidget.style.opacity = '1';
                    chatWidget.style.transform = 'scale(1)';
                }, 10);
            } else {
                chatWidget.style.opacity = '0';
                chatWidget.style.transform = 'scale(0.9)';
                setTimeout(() => chatWidget.classList.add('hidden'), 500);
            }
        });

        closeChat?.addEventListener('click', () => {
            chatWidget.style.opacity = '0';
            chatWidget.style.transform = 'scale(0.9)';
            setTimeout(() => chatWidget.classList.add('hidden'), 500);
        });

        // Chat Sub-Navigation
        const triggerForm = document.getElementById('trigger-chat-form');
        const backToMenu = document.getElementById('back-to-menu');
        const mainMenu = document.getElementById('chat-main-menu');
        const bookingContainer = document.getElementById('chat-booking-container');

        if (triggerForm && backToMenu && mainMenu && bookingContainer) {
            triggerForm.addEventListener('click', () => {
                mainMenu.classList.add('hidden');
                bookingContainer.classList.remove('hidden');
            });

            backToMenu.addEventListener('click', () => {
                bookingContainer.classList.add('hidden');
                mainMenu.classList.remove('hidden');
            });
        }

        // Chat Form Submission
        const chatForm = document.getElementById('chat-booking-form');
        const successMsg = document.getElementById('chat-success-msg');
        if (chatForm && successMsg) {
            chatForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const data = {
                    name: document.getElementById('chat-name').value,
                    phone: document.getElementById('chat-phone').value,
                    address: document.getElementById('chat-address').value,
                    timestamp: new Date().toLocaleString()
                };
                console.log('Syncing lead to Excel/Logistics Sheet:', data);
                
                bookingContainer.classList.add('hidden');
                successMsg.classList.remove('hidden');
            });
        }
    }
});
