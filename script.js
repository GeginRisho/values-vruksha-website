/* ==========================================================================
   VALUES VRUKSHA PRIVATE LIMITED — GLOBAL JAVASCRIPT LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initStickyHeader();
  initMobileMenu();
  initCounters();
  initFaqAccordion();
  initBackToTop();
  initContactForm();
  initTrainingFilters();
  initGalleryFilters();
  initCarousels();
  initLightbox();
});

/* ---------- Loader Screen ---------- */
function initLoader() {
  const loader = document.getElementById('loading-screen');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
          loader.style.display = 'none';
        }, 500);
      }, 300); // Small delay to guarantee layout calculations complete
    });
    
    // Safety fallback in case window.load takes too long
    setTimeout(() => {
      if (loader.style.display !== 'none') {
        loader.style.opacity = '0';
        setTimeout(() => {
          loader.style.display = 'none';
        }, 500);
      }
    }, 3000);
  }
}

/* ---------- Sticky Navigation Header ---------- */
function initStickyHeader() {
  const header = document.querySelector('header');
  if (header) {
    const checkScroll = () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Check immediately on load
  }
}

/* ---------- Hamburger Mobile Navigation Menu ---------- */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  if (toggleBtn && navMenu) {
    // Toggle menu
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleBtn.classList.toggle('open');
      navMenu.classList.toggle('open');
      
      // Toggle body scroll to prevent overlay scrolling issues
      if (navMenu.classList.contains('open')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });
    
    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        toggleBtn.classList.remove('open');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
        toggleBtn.classList.remove('open');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }
}

/* ---------- Statistical Counters (Vanilla JS CountUp) ---------- */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  if (counters.length === 0) return;
  
  const countUp = (counter) => {
    const target = parseInt(counter.getAttribute('data-target'), 10);
    const suffix = counter.getAttribute('data-suffix') || '';
    const duration = 2000; // ms
    const startTime = performance.now();
    
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function (easeOutQuad)
      const easeProgress = progress * (2 - progress);
      const currentValue = Math.floor(easeProgress * target);
      
      counter.textContent = currentValue.toLocaleString() + suffix;
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        counter.textContent = target.toLocaleString() + suffix;
      }
    };
    
    requestAnimationFrame(animate);
  };
  
  // Set up intersection observer for counters
  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, observerOptions);
  
  counters.forEach(counter => {
    // Save target and clear content initially
    const textVal = counter.textContent;
    const cleanNum = parseInt(textVal.replace(/[^0-9]/g, ''), 10);
    const suffix = textVal.replace(/[0-9,]/g, '');
    
    counter.setAttribute('data-target', cleanNum);
    counter.setAttribute('data-suffix', suffix);
    counter.textContent = '0' + suffix;
    
    observer.observe(counter);
  });
}

/* ---------- FAQ Accordion ---------- */
function initFaqAccordion() {
  const faqQuestions = document.querySelectorAll('.faq-question');
  
  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const item = question.parentElement;
      const isActive = item.classList.contains('active');
      
      // Close all open FAQs
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
      
      // Toggle current FAQ
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* ---------- Floating Controls & Back to Top ---------- */
function initBackToTop() {
  const backToTopBtn = document.querySelector('.float-back-to-top');
  
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });
    
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

/* ---------- Contact Form Handling ---------- */
function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Basic client-side validation
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const phone = document.getElementById('form-phone').value.trim();
      const subject = document.getElementById('form-subject').value.trim();
      const message = document.getElementById('form-message').value.trim();
      
      if (!name || !email || !phone || !subject || !message) {
        alert('Please fill out all fields before sending.');
        return;
      }
      
      // Show success loading state
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      
      // Simulate submission success and trigger direct mailto compose
      setTimeout(() => {
        // Construct standard mailto query parameter matching
        const bodyContent = `Name: ${name}%0APhone: ${phone}%0A%0AMessage:%0A${message}`;
        const mailtoUrl = `mailto:valuesvruksha@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyContent)}`;
        
        // Open user's email client
        window.location.href = mailtoUrl;
        
        // Reset submit button and form
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Redirected to Mail';
        contactForm.reset();
        
        setTimeout(() => {
          submitBtn.innerHTML = originalText;
        }, 3000);
      }, 1000);
    });
  }
}

/* ---------- Course search and category filters on training page ---------- */
function initTrainingFilters() {
  const searchInput = document.getElementById('course-search');
  const filterButtons = document.querySelectorAll('.training-filters .filter-btn');
  const courseCards = document.querySelectorAll('.course-card');
  
  if (courseCards.length === 0) return;
  
  let currentCategory = 'all';
  let searchQuery = '';
  
  const filterCourses = () => {
    courseCards.forEach(card => {
      const cardCategory = card.getAttribute('data-category') || '';
      const cardTitle = card.querySelector('h3').textContent.toLowerCase();
      const cardDesc = card.querySelector('p').textContent.toLowerCase();
      
      const matchesCategory = (currentCategory === 'all' || cardCategory === currentCategory);
      const matchesSearch = (cardTitle.includes(searchQuery) || cardDesc.includes(searchQuery));
      
      if (matchesCategory && matchesSearch) {
        card.classList.remove('hidden');
        // Trigger AOS animation refresh if visible
        if (typeof AOS !== 'undefined') {
          AOS.refresh();
        }
      } else {
        card.classList.add('hidden');
      }
    });
  };
  
  // Attach search input listener
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      filterCourses();
    });
  }
  
  // Attach category filter buttons
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-filter') || 'all';
      filterCourses();
    });
  });
  
  // Modal details toggle logic for courses
  const enrollButtons = document.querySelectorAll('.btn-enroll-details');
  const modal = document.getElementById('course-modal');
  const modalClose = document.querySelector('.modal-close');
  
  if (modal) {
    enrollButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const title = btn.getAttribute('data-course-title') || 'Course Details';
        const duration = btn.getAttribute('data-course-duration') || 'Self-paced';
        const syllabus = btn.getAttribute('data-course-syllabus') || 'Features coming soon';
        
        document.getElementById('modal-course-title').textContent = title;
        document.getElementById('modal-course-duration').textContent = duration;
        
        // Parse features / bullet syllabus
        const syllabusList = document.getElementById('modal-course-syllabus');
        syllabusList.innerHTML = '';
        syllabus.split(';').forEach(item => {
          if (item.trim()) {
            const li = document.createElement('li');
            li.innerHTML = `<i class="fas fa-check-circle"></i> ${item.trim()}`;
            syllabusList.appendChild(li);
          }
        });
        
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });
    
    if (modalClose) {
      modalClose.addEventListener('click', () => {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      });
    }
    
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }
}

/* ---------- Gallery filters ---------- */
function initGalleryFilters() {
  const filterButtons = document.querySelectorAll('.gallery-filters .filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');
  
  if (galleryCards.length === 0) return;
  
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active states
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filterValue = btn.getAttribute('data-filter') || 'all';
      
      galleryCards.forEach(card => {
        const categories = card.getAttribute('data-category') || '';
        const categoryList = categories.split(' ').map(c => c.trim());
        
        if (filterValue === 'all' || categoryList.includes(filterValue)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
      
      // Refresh AOS layout positionings
      if (typeof AOS !== 'undefined') {
        AOS.refresh();
      }
    });
  });
}

/* ---------- Third Party Carousels (SwiperJS) ---------- */
function initCarousels() {
  // Testimonials Carousel
  if (document.querySelector('.testimonials-swiper')) {
    new Swiper('.testimonials-swiper', {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
        }
      }
    });
  }
  
  // Partner College Carousel (MoUs)
  if (document.querySelector('.partners-swiper')) {
    new Swiper('.partners-swiper', {
      slidesPerView: 2,
      spaceBetween: 20,
      loop: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      breakpoints: {
        576: {
          slidesPerView: 3,
        },
        768: {
          slidesPerView: 4,
        },
        1024: {
          slidesPerView: 5,
        }
      }
    });
  }
}

/* ---------- GLightbox Overlay ---------- */
function initLightbox() {
  if (typeof GLightbox !== 'undefined') {
    GLightbox({
      selector: '.glightbox',
      openEffect: 'zoom',
      closeEffect: 'zoom',
      slideEffect: 'slide',
      loop: true
    });
  }
}
