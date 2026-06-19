document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Sticky Navigation Header on Scroll
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Mobile Menu Toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = navToggle.querySelector('i');
      if (navLinks.classList.contains('active')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });

    // Close mobile menu when clicking any nav link
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = navToggle.querySelector('i');
        icon.className = 'fa-solid fa-bars';
      });
    });
  }

  // 3. Scroll Reveal Animation using Intersection Observer
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once revealed, we don't need to observe it anymore
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // 4. Cheerful Click Particle Burst Effect
  // Spawns cute child-friendly emojis when clicking interactive buttons
  const clickables = document.querySelectorAll('.btn, .program-btn, .logo, .social-link, #formSubmitBtn');
  const emojis = ['⭐', '✨', '🎈', '🍭', '🎨', '🎵', '📚', '🧸', '🌈', '🍦'];

  clickables.forEach(clickable => {
    clickable.addEventListener('click', (e) => {
      // Find coordinates relative to the document
      const rect = clickable.getBoundingClientRect();
      const x = rect.left + rect.width / 2 + window.scrollX;
      const y = rect.top + rect.height / 2 + window.scrollY;

      createBurst(x, y);
    });
  });

  function createBurst(x, y) {
    const particleCount = 8;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('span');
      particle.className = 'star-particle';
      
      // Random emoji
      particle.innerText = emojis[Math.floor(Math.random() * emojis.length)];
      
      // Random coordinates and angles for translation
      const angle = Math.random() * Math.PI * 2;
      const velocity = 50 + Math.random() * 80; // distance multiplier
      const dx = Math.cos(angle) * velocity;
      const dy = Math.sin(angle) * velocity - 20; // bias upwards
      const rotation = Math.random() * 360;

      // Assign custom variables to trigger dynamic CSS animation keyframes
      particle.style.setProperty('--dx', `${dx}px`);
      particle.style.setProperty('--dy', `${dy}px`);
      particle.style.setProperty('--angle', `${rotation}deg`);

      // Position absolute inside body
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;

      document.body.appendChild(particle);

      // Clean up DOM after animation completes
      setTimeout(() => {
        particle.remove();
      }, 800);
    }
  }

  // 5. Contact Form Consultation Submission handler
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const parentName = document.getElementById('parentName').value;
      const submitBtn = document.getElementById('formSubmitBtn');
      const originalText = submitBtn.innerHTML;

      // Visual feedback states
      submitBtn.disabled = true;
      submitBtn.innerHTML = '신청을 보내는 중... 💌';
      submitBtn.style.opacity = '0.7';

      setTimeout(() => {
        // Success state
        submitBtn.innerHTML = '신청이 완료되었습니다! 🎈';
        submitBtn.style.backgroundColor = '#80ED99'; // Change to success green
        submitBtn.style.color = '#FFFFFF';

        // Show a cute alert
        alert(`반갑습니다, ${parentName} 학부모님! 
코코 선생님께 문의가 성공적으로 전송되었습니다. 
빠른 시간 내에 친절한 상담 문자를 보내드리겠습니다! 💛`);

        // Reset the button and form after some time
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          submitBtn.style.backgroundColor = '';
          submitBtn.style.color = '';
          submitBtn.style.opacity = '';
          contactForm.reset();
        }, 1500);

      }, 1200);
    });
  }

});
