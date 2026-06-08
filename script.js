document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================================================
       SPOTLIGHT MOUSE GLOW EFFECT
       ========================================================================== */
    const spotlight = document.getElementById('spotlight');
    
    if (spotlight) {
        document.addEventListener('mousemove', (e) => {
            // Only update spotlight if screen size is desktop
            if (window.innerWidth > 1024) {
                const x = e.clientX;
                const y = e.clientY;
                spotlight.style.background = `radial-gradient(600px at ${x}px ${y}px, rgba(0, 240, 255, 0.04), transparent 80%)`;
            }
        });
    }

    /* ==========================================================================
       SCROLL ACTIVE NAVIGATION HIGHLIGHTING (IntersectionObserver)
       ========================================================================== */
    const sections = document.querySelectorAll('.scroll-section, #landing');
    const navLinks = document.querySelectorAll('.nav-link');

    const observerOptions = {
        root: null, // viewport
        rootMargin: '-30% 0px -40% 0px', // focused area in the middle of the screen
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // If it's landing, highlight about since landing doesn't have a direct menu item
                const targetId = id === 'landing' ? 'about' : id;
                
                navLinks.forEach(link => {
                    const href = link.getAttribute('href').substring(1);
                    if (href === targetId) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    /* ==========================================================================
       SMOOTH SCROLLING AND FOCUS MANAGEMENT
       ========================================================================== */
    const allScrollLinks = document.querySelectorAll('a[href^="#"]');

    allScrollLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                // Scroll to target element
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Update URL hash without jumping
                history.pushState(null, null, targetId);

                // Add active state to nav immediately
                if (link.classList.contains('nav-link')) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    });

    /* ==========================================================================
       CERTIFICATE VIEW MODAL
       ========================================================================== */
    const modal = document.getElementById('cert-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const modalDownload = document.getElementById('modal-download');
    const modalClose = document.getElementById('modal-close');
    const modalOverlay = document.getElementById('modal-overlay');
    
    const viewCertButtons = document.querySelectorAll('.view-cert-btn');

    function openModal(title, fileUrl) {
        if (!modal) return;
        
        modalTitle.textContent = title;
        modalDownload.href = fileUrl;
        
        // Clear previous content
        modalBody.innerHTML = '';
        
        // Check file extension
        const isPdf = fileUrl.toLowerCase().endsWith('.pdf');
        
        if (isPdf) {
            // Load PDF in iframe or embed
            const embed = document.createElement('iframe');
            embed.src = fileUrl;
            embed.type = 'application/pdf';
            modalBody.appendChild(embed);
        } else {
            // Load Image
            const img = document.createElement('img');
            img.src = fileUrl;
            img.alt = title;
            modalBody.appendChild(img);
        }
        
        // Open modal
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Prevent main page scrolling
    }

    function closeModal() {
        if (!modal) return;
        
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Restore main page scrolling
        
        // Delay clearing content slightly for visual transition
        setTimeout(() => {
            modalBody.innerHTML = '';
        }, 300);
    }

    // Attach click events to all cert buttons (both main cards and extra items)
    viewCertButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Try to find the target URL in data attributes
            const card = btn.closest('.cert-card') || btn.closest('.extra-cert-item');
            if (!card) return;
            
            const fileUrl = card.getAttribute('data-pdf') || card.getAttribute('data-cert');
            let title = '';
            
            if (card.classList.contains('cert-card')) {
                title = card.querySelector('.cert-title').textContent;
            } else {
                title = card.querySelector('.extra-cert-details h4').textContent;
            }
            
            if (fileUrl) {
                openModal(title, fileUrl);
            }
        });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

    // Escape key closes modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
            closeModal();
        }
    });

    /* ==========================================================================
       EXTRA CERTIFICATES ACCORDION
       ========================================================================== */
    const accordionToggle = document.getElementById('toggle-extra-certs');
    const accordionContent = document.getElementById('extra-certs-content');

    if (accordionToggle && accordionContent) {
        accordionToggle.addEventListener('click', () => {
            const isOpen = accordionToggle.classList.toggle('open');
            accordionContent.classList.toggle('show');
            
            const labelSpan = accordionToggle.querySelector('span');
            if (labelSpan) {
                labelSpan.textContent = isOpen ? 'Hide Additional Certificates' : 'View Additional Certificates';
            }
        });
    }
});
