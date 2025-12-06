const htmlEl = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');

    function setTheme(theme) {
      if (theme === 'light') {
        htmlEl.classList.remove('dark');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
      } else {
        htmlEl.classList.add('dark');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
      }
      localStorage.setItem('theme', theme);
    }

    // Init theme
    (() => {
      const storedTheme = localStorage.getItem('theme');
      if (storedTheme) {
        setTheme(storedTheme);
      } else {
        setTheme('dark');
      }
    })();

    themeToggle.addEventListener('click', () => {
      const isDark = htmlEl.classList.contains('dark');
      setTheme(isDark ? 'light' : 'dark');
    });

    // Cursor
    const cursorDot = document.getElementById('cursor-dot');
    window.addEventListener('mousemove', (e) => {
      cursorDot.style.top = e.clientY + 'px';
      cursorDot.style.left = e.clientX + 'px';
    });

    // Scroll progress + back to top
    const progressBar = document.getElementById('progress-bar');
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      progressBar.style.width = progress + '%';

      if (scrollTop > 350) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Mobile menu
    const mobileMenu = document.getElementById('mobileMenu');
    const menuToggle = document.getElementById('menuToggle');

    function toggleMobile(open) {
      if (open === undefined) {
        mobileMenu.classList.toggle('open');
      } else {
        if (open) mobileMenu.classList.add('open');
        else mobileMenu.classList.remove('open');
      }
    }

    menuToggle.addEventListener('click', () => toggleMobile());

    // AOS init
    AOS.init({
      once: true,
      offset: 80,
      duration: 600,
      easing: 'ease-out-cubic',
    });

    // GSAP hero animation
    gsap.from('#home h1', { opacity: 0, y: 25, duration: 0.9, delay: 0.2 });
    gsap.from('#home p', { opacity: 0, y: 20, duration: 0.8, delay: 0.45 });
    gsap.from('#home .magnetic-btn', { opacity: 0, y: 20, duration: 0.8, delay: 0.7, stagger: 0.1 });

    // tsParticles
    tsParticles.load('tsparticles', {
      background: { color: { value: '#020617' } },
      fpsLimit: 60,
      interactivity: {
        detectsOn: 'canvas',
        events: {
          onHover: { enable: true, mode: 'repulse' },
          resize: true
        },
        modes: {
          repulse: { distance: 80, duration: 0.4 }
        }
      },
      particles: {
        color: { value: '#22d3ee' },
        links: {
          color: '#22d3ee',
          distance: 130,
          enable: true,
          opacity: 0.4,
          width: 1
        },
        collisions: { enable: false },
        move: {
          direction: 'none',
          enable: true,
          outModes: 'bounce',
          random: false,
          speed: 0.6,
          straight: false
        },
        number: { density: { enable: true, area: 900 }, value: 70 },
        opacity: { value: 0.6 },
        shape: { type: 'circle' },
        size: { value: { min: 1, max: 3 } }
      },
      detectRetina: true
    });