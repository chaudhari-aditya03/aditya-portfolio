// --- EmailJS Configuration ---
        (function() {
            // Replace with your actual EmailJS configuration
            emailjs.init({
                publicKey: "YOUR_EMAILJS_PUBLIC_KEY", // Get this from EmailJS
            });
        })();

        // --- Global Selectors ---
        const body = document.body;
        const progressbar = document.getElementById('progress-bar');
        const cursor = document.getElementById('mouse-cursor');
        const backToTopBtn = document.getElementById('back-to-top');
        const themeToggle = document.getElementById('theme-toggle');

        // 1. Initialize AOS (Animate On Scroll)
        AOS.init({ duration: 1000, easing: 'ease-out-quad', once: true });

        // 2. Pre-Loader Execution
        setTimeout(() => {
          document.getElementById('loader').style.display = 'none';
          body.style.opacity = '1'; 
        }, 1200); 

        // 3. Contact Form Submission Logic (EmailJS)
        document.getElementById('contact-form').addEventListener('submit', function(event) {
            event.preventDefault();
            const formMessage = document.getElementById('form-message');
            formMessage.textContent = 'Sending...';
            formMessage.classList.remove('hidden', 'text-green-500', 'text-red-500');
            formMessage.classList.add('block', 'text-cyan-400');

            emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', this)
                .then(() => {
                    formMessage.textContent = 'Message sent successfully! Thank you.';
                    formMessage.classList.remove('text-cyan-400');
                    formMessage.classList.add('text-green-500');
                    document.getElementById('contact-form').reset();
                }, (error) => {
                    formMessage.textContent = 'Failed to send message. Please try again or use direct email.';
                    formMessage.classList.remove('text-cyan-400');
                    formMessage.classList.add('text-red-500');
                    console.error('EmailJS Error:', error);
                });
        });

        // 4. Parallax, Scroll Progress, & Back to Top Logic
        window.addEventListener("scroll", () => {
            // Parallax
            document.documentElement.style.setProperty("--scroll", window.scrollY);

            // Scroll Progress
            const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
            progressbar.style.width = scrollPercent + '%';

            // Back to Top
            backToTopBtn.style.opacity = window.scrollY > 300 ? '1' : '0';
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        
        // 5. Custom Mouse Cursor Logic
        document.addEventListener('mousemove', (e) => {
            cursor.style.opacity = '1';
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        // 6. Theme Toggle Logic (Dark/Light Mode)
        function toggleTheme() {
            if (body.classList.contains('dark')) {
                body.classList.remove('dark');
                body.classList.add('light');
                themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
                localStorage.setItem('theme', 'light');
            } else {
                body.classList.remove('light');
                body.classList.add('dark');
                themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
                localStorage.setItem('theme', 'dark');
            }
        }

        themeToggle.addEventListener('click', toggleTheme);
        
        // Apply saved theme on load
        const savedTheme = localStorage.getItem('theme') || 'dark';
        body.classList.remove('dark', 'light');
        body.classList.add(savedTheme);
        themeToggle.innerHTML = savedTheme === 'dark' ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';


        // 7. Initialize tsParticles (Animated Background)
        tsParticles.load('tsparticles', {
            background: { color: { value: 'transparent' } },
            fpsLimit: 60,
            interactivity: { events: { onHover: { enable: true, mode: 'grab' } }, modes: { grab: { links: { opacity: 0.1 } } } },
            particles: {
                color: { value: "#22d3ee" },
                links: { color: "#3b82f6", distance: 150, enable: true, opacity: 0.3, width: 1 },
                move: { direction: "none", enable: true, outModes: { default: "bounce" }, random: false, speed: 0.5, straight: false },
                number: { density: { enable: true, area: 800 }, value: 80 },
                opacity: { value: 0.5 },
                shape: { type: "circle" },
                size: { value: { min: 1, max: 3 } },
            },
            detectRetina: true,
        });

        // 8. General Navigation & Interactions (from previous step)
        VanillaTilt.init(document.querySelectorAll(".tilt-card"), { max: 10, speed: 400, glare: true, "max-glare": 0.3 });
        
        // Hero Title Letter Reveal Animation
        document.addEventListener('DOMContentLoaded', () => {
            const textElement = document.querySelector(".reveal-text");
            if (textElement) { 
                const textContent = textElement.textContent;
                textElement.innerHTML = textContent.replace(/\S/g, "<span class='letter' style='opacity:0;'>$&</span>");

                anime.timeline()
                    .add({
                        targets: ".letter",
                        opacity: [0, 1],
                        easing: "easeInOutQuad",
                        duration: 40,
                        delay: (el, i) => 30 * i + 500
                    });
            }
        });

        // Magnetic Hover Buttons Effect
        document.querySelectorAll(".magnetic").forEach((btn) => {
          btn.addEventListener("mousemove", function (e) {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
            btn.style.transition = 'transform 0.1s ease-out';
          });
          btn.addEventListener("mouseleave", function () {
            btn.style.transform = "translate(0px, 0px)";
            btn.style.transition = 'transform 0.3s ease-in-out';
          });
        });

        // Navbar Scroll Effect
        window.addEventListener('scroll', function() {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }
        });

        // Mobile Menu Logic (Simplified for brevity)
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const closeMobileMenuButton = document.getElementById('close-mobile-menu');
        const mobileMenu = document.getElementById('mobile-menu');

        function openMobileMenu() {
            mobileMenu.classList.remove('hidden');
            setTimeout(() => { mobileMenu.classList.add('translate-x-0'); mobileMenu.classList.remove('-translate-x-full'); }, 10);
        }

        function closeMobileMenu() {
            mobileMenu.classList.add('-translate-x-full'); mobileMenu.classList.remove('translate-x-0');
            setTimeout(() => { mobileMenu.classList.add('hidden'); }, 300);
        }

        mobileMenuButton.addEventListener('click', openMobileMenu);
        closeMobileMenuButton.addEventListener('click', closeMobileMenu);
        document.querySelectorAll('#mobile-menu a').forEach(link => { link.addEventListener('click', closeMobileMenu); });
