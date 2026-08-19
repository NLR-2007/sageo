document.addEventListener('DOMContentLoaded', () => {
  // 1. ⏱️ 6:17 PM (18:17) TIME-LOCKED SURPRISE ENGINE
  let isRevealed = false;

  const triggerNLRSurprise = (isLiveReveal = false) => {
    if (isRevealed) return;
    isRevealed = true;

    // Document Title
    const titleEl = document.getElementById('pageTitle');
    if (titleEl) titleEl.innerText = "NLR Group — AI & Search Optimization | SEO • GEO • AEO";

    // Header Brand
    const navBrandName = document.getElementById('navBrandName');
    const navBrandTagline = document.getElementById('navBrandTagline');
    if (navBrandName) navBrandName.innerText = "NLR Group";
    if (navBrandTagline) navBrandTagline.innerText = "NLR GROUP OF COMPANIES";

    // Hero Attribution
    const heroAttribution = document.getElementById('heroAttribution');
    const heroBrandHolder = document.getElementById('heroBrandHolder');
    if (heroAttribution && heroBrandHolder) {
      heroAttribution.innerHTML = `DEVELOPED BY <strong style="color:var(--foreground);">NLR GROUP OF COMPANIES</strong>`;
    }

    // Drawer Footer
    const drawerLabel = document.getElementById('drawerLabel');
    const drawerBrand = document.getElementById('drawerBrand');
    if (drawerLabel) drawerLabel.innerText = "DEVELOPED BY";
    if (drawerBrand) drawerBrand.innerText = "NLR GROUP OF COMPANIES";

    // Philosophy Manifesto Paragraph 2
    const p2 = document.getElementById('philosophyPara2');
    if (p2) {
      p2.innerHTML = "Engineered by NLR Group of Companies with deep technical precision, semantic intelligence, and unstoppable growth for ambitious brands worldwide.";
      if (typeof initWordReveal === 'function') initWordReveal();
    }

    // Protocol Section Tag
    const protocolTag = document.getElementById('protocolTag');
    if (protocolTag) protocolTag.innerText = "NLR TRI-OPTIMIZATION PROTOCOL";

    // CTA Button
    const startWritingBtn = document.getElementById('startWritingBtn');
    if (startWritingBtn) startWritingBtn.innerText = "Contact NLR Group";

    // Footer Copyright & Attribution
    const footerCopyright = document.getElementById('footerCopyright');
    const footerAttribution = document.getElementById('footerAttribution');
    if (footerCopyright) footerCopyright.innerText = "© 2026 NLR Group of Companies. All rights reserved.";
    if (footerAttribution) footerAttribution.innerText = "DEVELOPED BY NLR GROUP OF COMPANIES";

    // Social Links
    const headerLinkedIn = document.getElementById('headerLinkedIn');
    const headerTwitter = document.getElementById('headerTwitter');
    if (headerLinkedIn) headerLinkedIn.href = "https://linkedin.com/in/nimmalokeshreddy/";
    if (headerTwitter) headerTwitter.href = "https://x.com/NLR_2007";

    // Add visual celebration effect
    const navbar = document.getElementById('navbar');
    if (navbar) navbar.classList.add('surprise-flash');

    if (isLiveReveal) {
      showToast('✨ SURPRISE! Developed by NLR GROUP OF COMPANIES', 'success');
    }
  };

  const checkTimingSchedule = () => {
    const now = new Date();
    // Reveal time: Today at 18:17:00 (6:17 PM)
    const target = new Date();
    target.setHours(18, 17, 0, 0);

    const timeDiff = target.getTime() - now.getTime();

    if (timeDiff <= 0) {
      // Already past 6:17 PM -> Reveal immediately
      triggerNLRSurprise(false);
    } else {
      // Schedule trigger at exact 6:17:00 PM
      console.log(`⏱️ NLR Group Surprise scheduled in ${Math.round(timeDiff / 1000)} seconds (at 6:17 PM sharp).`);
      setTimeout(() => {
        triggerNLRSurprise(true);
      }, timeDiff);
    }
  };

  checkTimingSchedule();

  // 💡 Easter Egg / Preview Trigger: Double-click logo or press Ctrl + Shift + S to preview surprise anytime
  const brandLogoLink = document.getElementById('brandLogoLink');
  if (brandLogoLink) {
    brandLogoLink.addEventListener('dblclick', (e) => {
      e.preventDefault();
      triggerNLRSurprise(true);
      showToast('🎉 Preview Triggered: NLR GROUP OF COMPANIES revealed!');
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 's') {
      triggerNLRSurprise(true);
      showToast('🎉 Preview Triggered: NLR GROUP OF COMPANIES revealed!');
    }
  });

  // 2. Navbar Scroll Effect & Active Link Highlight
  const navbar = document.getElementById('navbar');
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('section[id]');

  const handleScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let currentSection = 'home';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${currentSection}`) {
        item.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 3. Intersection Observer for Scroll Animations
  const revealElements = document.querySelectorAll('.reveal-fade-up');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // 4. Dynamic Word-by-Word Scroll Reveal for Philosophy Section
  const initWordReveal = () => {
    const p1 = document.getElementById('philosophyPara1');
    const p2 = document.getElementById('philosophyPara2');
    if (!p1 || !p2) return;

    const wrapWords = (element) => {
      const text = element.textContent.trim();
      const words = text.split(/\s+/);
      element.innerHTML = words.map(w => `<span class="word-reveal">${w} </span>`).join('');
    };

    wrapWords(p1);
    wrapWords(p2);

    const allWordSpans = document.querySelectorAll('.word-reveal');
    const revealArea = document.getElementById('philosophyRevealArea');

    const updateWordsOpacity = () => {
      if (!revealArea) return;
      const rect = revealArea.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const startTrigger = windowHeight * 0.85;
      const endTrigger = windowHeight * 0.2;
      const totalDist = startTrigger - endTrigger;
      const currentPos = startTrigger - rect.top;
      
      let progress = Math.max(0, Math.min(1, currentPos / (rect.height + totalDist * 0.5)));
      
      const totalWords = allWordSpans.length;
      const activeCount = Math.floor(progress * totalWords * 1.25);

      allWordSpans.forEach((span, idx) => {
        if (idx <= activeCount) {
          span.classList.add('active');
        } else {
          span.classList.remove('active');
        }
      });
    };

    window.addEventListener('scroll', updateWordsOpacity, { passive: true });
    updateWordsOpacity();
  };

  initWordReveal();

  // 5. Mobile Menu Drawer
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerClose = document.getElementById('drawerClose');
  const mobileNavItems = document.querySelectorAll('.mobile-nav-item');

  const openDrawer = () => {
    mobileDrawer.classList.add('open');
    drawerBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    mobileDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
  mobileNavItems.forEach(link => link.addEventListener('click', closeDrawer));

  // 6. Toast System
  const toastContainer = document.getElementById('toastContainer');
  const showToast = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <span>${message}</span>
    `;
    toastContainer.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 4500);
  };

  // 7. Modals System
  const appModal = document.getElementById('appModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  const openModal = (title, contentHtml) => {
    modalTitle.innerHTML = title;
    modalBody.innerHTML = contentHtml;
    appModal.classList.add('active');
    appModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    appModal.classList.remove('active');
    appModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (appModal) {
    appModal.addEventListener('click', (e) => {
      if (e.target === appModal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && appModal.classList.contains('active')) {
      closeModal();
    }
  });

  // 8. Interactive SEO + GEO + AEO Live Scanner
  const triggerAuditModal = (targetUrl = '') => {
    const displayUrl = targetUrl || 'your website';
    const currentBrand = isRevealed ? 'NLR GROUP OF COMPANIES' : 'TriRank AI Engine';
    
    openModal(`SEO + GEO + AEO Audit for ${displayUrl}`, `
      <div style="display:flex; flex-direction:column; gap:1.2rem;">
        <div style="background:rgba(255,255,255,0.04); border-radius:0.85rem; padding:1rem; border:1px solid rgba(255,255,255,0.1);">
          <div style="display:flex; justify-content:space-between; margin-bottom:0.4rem;">
            <span style="font-size:0.85rem; font-weight:600; color:#fff;">Google SEO Visibility:</span>
            <span style="font-size:0.85rem; color:#86efac; font-weight:700;">84% (High Potential)</span>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom:0.4rem;">
            <span style="font-size:0.85rem; font-weight:600; color:#fff;">ChatGPT & Claude GEO Index:</span>
            <span style="font-size:0.85rem; color:#facc15; font-weight:700;">42% (Needs Optimization)</span>
          </div>
          <div style="display:flex; justify-content:space-between;">
            <span style="font-size:0.85rem; font-weight:600; color:#fff;">Perplexity & Voice AEO Rank:</span>
            <span style="font-size:0.85rem; color:#f87171; font-weight:700;">31% (Unclaimed Citations)</span>
          </div>
        </div>

        <p style="font-size:0.875rem; line-height:1.5; color:var(--muted-foreground);">
          <strong>${currentBrand} Recommendation:</strong> Making your website visible 1st is our responsibility. We inject your schema into LLMs and rank you on page 1 across all engines.
        </p>

        <form class="modal-form" id="auditBookingForm">
          <input type="text" required placeholder="Your Name or Company" class="modal-input" />
          <input type="tel" required placeholder="Phone / WhatsApp" class="modal-input" />
          <input type="email" required placeholder="Email Address" class="modal-input" />
          <div style="display:flex; gap:0.75rem; margin-top:0.5rem;">
            <button type="submit" class="btn-primary" style="flex:1; justify-content:center;">Book Strategy Call</button>
            <a href="https://wa.me/917989505968?text=Hi,%20I%20want%20to%20make%20my%20website%20visible%201st%20with%20SEO+GEO+AEO" target="_blank" class="btn-glass liquid-glass" style="display:inline-flex; align-items:center; justify-content:center; text-decoration:none;">WhatsApp</a>
          </div>
        </form>
      </div>
    `);

    document.getElementById('auditBookingForm').addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal();
      showToast('Thank you! Strategy team will connect with your complete audit report within 2 hours.');
    });
  };

  // Header & Hero Triggers
  const headerAuditBtn = document.getElementById('headerAuditBtn');
  if (headerAuditBtn) {
    headerAuditBtn.addEventListener('click', () => {
      triggerAuditModal('Your Website');
    });
  }

  const heroForm = document.getElementById('heroSubscribeForm');
  const heroInput = document.getElementById('mindloop-hero-email');

  if (heroForm) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = heroInput.value.trim();
      if (!val) {
        showToast('Please enter your website URL or email to run the audit.', 'error');
        return;
      }
      triggerAuditModal(val);
      heroInput.value = '';
    });
  }

  const subscribeNowBtn = document.getElementById('subscribeNowBtn');
  if (subscribeNowBtn) {
    subscribeNowBtn.addEventListener('click', () => {
      triggerAuditModal('Your Website');
    });
  }

  const startWritingBtn = document.getElementById('startWritingBtn');
  if (startWritingBtn) {
    startWritingBtn.addEventListener('click', () => {
      const contactTitle = isRevealed ? 'Contact NLR GROUP OF COMPANIES' : 'Contact Optimization Team';
      openModal(contactTitle, `
        <div style="display:flex; flex-direction:column; gap:1rem;">
          <p style="font-size:0.9rem; color:var(--muted-foreground);">
            Reach out directly to the founders & AI optimization engineers.
          </p>

          <div style="display:flex; flex-direction:column; gap:0.5rem; font-size:0.875rem;">
            <div>📞 <strong>Phone:</strong> <a href="tel:+917989505968" style="color:var(--foreground); text-decoration:none;">+91 79895 05968</a> / <a href="tel:+916302245307" style="color:var(--foreground); text-decoration:none;">+91 63022 45307</a></div>
            <div>✉️ <strong>Email:</strong> <a href="mailto:nlrgroupofcompany@gmail.com" style="color:var(--foreground); text-decoration:none;">nlrgroupofcompany@gmail.com</a></div>
            ${isRevealed ? `<div>🌐 <strong>Official Website:</strong> <a href="https://nlrgroupofcompany.in" target="_blank" style="color:var(--foreground); text-decoration:none;">nlrgroupofcompany.in</a></div>` : ''}
          </div>

          <form class="modal-form" id="directContactForm" style="margin-top:0.5rem;">
            <input type="text" required placeholder="Your Name" class="modal-input" />
            <input type="email" required placeholder="Your Email" class="modal-input" />
            <textarea required placeholder="Tell us about your project or website goals..." class="modal-textarea"></textarea>
            <button type="submit" class="btn-primary" style="width:100%; justify-content:center;">Send Message</button>
          </form>
        </div>
      `);

      document.getElementById('directContactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        closeModal();
        showToast('Message sent! We will respond shortly.');
      });
    });
  }

  const termsLink = document.getElementById('termsLink');
  if (termsLink) {
    termsLink.addEventListener('click', (e) => {
      e.preventDefault();
      openModal('Terms of Service', `
        <p>We provide ethical, white-hat SEO, Generative Engine Optimization (GEO), and Answer Engine Optimization (AEO) services.</p>
        <br>
        <p>Our commitment: Making your website visible 1st is our responsibility, executed through verified technical best practices.</p>
      `);
    });
  }

  const contactLink = document.getElementById('contactLink');
  if (contactLink) {
    contactLink.addEventListener('click', (e) => {
      e.preventDefault();
      startWritingBtn.click();
    });
  }
});
