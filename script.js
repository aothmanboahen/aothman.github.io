document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Loading Screen
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 500);
        }, 1500);
    });

    // 2. Custom Cursor Glow
    const glow = document.querySelector('.cursor-glow');
    document.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    });

    // 3. Animated Typing Effect
    const typingElement = document.querySelector('.typing-text');
    const words = ["Turning Data into Insights", "Driving Business Decisions", "Building Intelligent Systems"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentWord = words[wordIndex];
        if (isDeleting) {
            typingElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }
    type();

    // 4. Sticky Header & Scroll Spy
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Sticky Header
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }

        // Scroll Spy
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 5. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Trigger skill bars if in about section
                if(entry.target.id === 'about') {
                    document.querySelectorAll('.skill-progress').forEach(progress => {
                        progress.style.width = progress.getAttribute('data-width');
                    });
                }

                // Trigger counters
                if(entry.target.id === 'experience') {
                    document.querySelectorAll('.counter').forEach(counter => {
                        const target = +counter.getAttribute('data-target');
                        const count = +counter.innerText;
                        const increment = target / 100;
                        if(count < target) {
                            const updateCount = () => {
                                const val = +counter.innerText;
                                if(val < target) {
                                    counter.innerText = Math.ceil(val + increment);
                                    setTimeout(updateCount, 20);
                                } else {
                                    counter.innerText = target;
                                }
                            }
                            updateCount();
                        }
                    });
                }
            }
        });
    }, { threshold: 0.2 });

    revealElements.forEach(el => revealObserver.observe(el));

    // 6. Back to Top
    const btt = document.getElementById('backToTop');
    btt.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 7. Form Validation & Submission
    const form = document.getElementById('portfolio-form');
    const status = document.getElementById('form-status');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        status.innerHTML = '<p style="color: var(--accent-orange); margin-top:1rem;">Sending Message...</p>';
        
        // Simulate API call
        setTimeout(() => {
            status.innerHTML = '<p style="color: #00ff00; margin-top:1rem;">Success! I will get back to you shortly.</p>';
            form.reset();
        }, 2000);
    });
});