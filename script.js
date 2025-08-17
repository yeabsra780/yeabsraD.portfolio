document.addEventListener("DOMContentLoaded", function () {
  // Theme Toggle
  const themeToggle = document.getElementById("themeToggle");
  const body = document.body;

  // Check for saved theme preference
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    body.classList.add(savedTheme);
  }

  themeToggle.addEventListener("click", function () {
    body.classList.toggle("dark-mode");

    // Save theme preference
    const currentTheme = body.classList.contains("dark-mode")
      ? "dark-mode"
      : "";
    localStorage.setItem("theme", currentTheme);
  });

  // Mobile Menu Toggle
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector("nav ul");

  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  // Close mobile menu when clicking a link
  const navLinks = document.querySelectorAll("nav ul li a");
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth",
        });
      }
    });
  });

  // Back to top button
  const backToTopBtn = document.querySelector(".back-to-top");

  window.addEventListener("scroll", function () {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add("active");
    } else {
      backToTopBtn.classList.remove("active");
    }
  });

  
  // Typing animation for hero text
  const typingText = document.querySelector(".typing-text");
  if (typingText) {
    const text = typingText.textContent;
    typingText.textContent = "";

    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < text.length) {
        typingText.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);
  }

  // Scroll reveal animation
  const scrollReveal = ScrollReveal({
    origin: "bottom",
    distance: "60px",
    duration: 1000,
    delay: 200,
    reset: true,
  });

  scrollReveal.reveal(
    ".about-content, .skills-grid, .projects-grid, .contact-cards",
    {
      interval: 200,
    }
  );
});
// Project Image Modal
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('imageModal');
    const modalContainer = document.createElement('div');
    modalContainer.className = 'modal-content-container';
    modal.appendChild(modalContainer);
    
    const modalImg = document.createElement('img');
    modalImg.className = 'modal-content';
    modalContainer.appendChild(modalImg);
    
    const captionText = document.createElement('div');
    captionText.className = 'modal-caption';
    modal.appendChild(captionText);
    
    const closeModal = document.createElement('span');
    closeModal.className = 'close-modal';
    closeModal.innerHTML = '&times;';
    modal.appendChild(closeModal);
    
    // Create control buttons
    const controlsDiv = document.createElement('div');
    controlsDiv.className = 'modal-controls';
    
    const zoomInBtn = document.createElement('button');
    zoomInBtn.className = 'modal-btn zoom-in';
    zoomInBtn.innerHTML = '+';
    
    const zoomOutBtn = document.createElement('button');
    zoomOutBtn.className = 'modal-btn zoom-out';
    zoomOutBtn.innerHTML = '-';
    
    const resetBtn = document.createElement('button');
    resetBtn.className = 'modal-btn reset-zoom';
    resetBtn.innerHTML = '↻';
    
    controlsDiv.appendChild(zoomInBtn);
    controlsDiv.appendChild(zoomOutBtn);
    controlsDiv.appendChild(resetBtn);
    
    // Add pinch zoom hint for mobile
    const pinchZoomHint = document.createElement('div');
    pinchZoomHint.className = '';
    pinchZoomHint.textContent = '';
    modal.appendChild(pinchZoomHint);
    
    modal.appendChild(controlsDiv);
    
    // Variables for zoom and pan
    let scale = 1;
    let posX = 0;
    let posY = 0;
    let isDragging = false;
    let startX, startY;
    
    // Get all view buttons
    const viewButtons = document.querySelectorAll('.view-btn');
    
    // Add click event to each button
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent scrolling
            
            // Reset zoom and position
            scale = 1;
            posX = 0;
            posY = 0;
            updateTransform();
            
            modalImg.src = this.getAttribute('data-img');
            modalImg.alt = this.parentElement.parentElement.querySelector('img').alt;
            captionText.textContent = modalImg.alt;
        });
    });
    
    // Close modal when X is clicked
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = ''; // Re-enable scrolling
    });
    
    // Close modal when clicking outside the image
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = ''; // Re-enable scrolling
        }
    });
    
    // Close modal with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = ''; // Re-enable scrolling
        }
    });
    
    // Zoom in button
    zoomInBtn.addEventListener('click', function() {
        scale *= 1.2;
        updateTransform();
    });
    
    // Zoom out button
    zoomOutBtn.addEventListener('click', function() {
        if (scale > 0.5) {
            scale /= 1.2;
            updateTransform();
        }
    });
    
    // Reset zoom button
    resetBtn.addEventListener('click', function() {
        scale = 1;
        posX = 0;
        posY = 0;
        updateTransform();
    });
    
    // Mouse wheel zoom
    modalImg.addEventListener('wheel', function(e) {
        e.preventDefault();
        
        const rect = modalImg.getBoundingClientRect();
        const offsetX = e.clientX - rect.left;
        const offsetY = e.clientY - rect.top;
        
        const delta = -e.deltaY;
        if (delta > 0) {
            // Zoom in
            scale *= 1.1;
        } else {
            // Zoom out
            if (scale > 0.5) {
                scale /= 1.1;
            }
        }
        
        // Adjust position to zoom toward mouse pointer
        posX = offsetX - (offsetX - posX) * (scale / (scale / 1.1));
        posY = offsetY - (offsetY - posY) * (scale / (scale / 1.1));
        
        updateTransform();
    });
    
    // Touch events for pinch zoom
    let touchStartDistance = 0;
    let initialScale = 1;
    
    modalImg.addEventListener('touchstart', function(e) {
        if (e.touches.length === 2) {
            e.preventDefault();
            touchStartDistance = getDistance(
                { x: e.touches[0].clientX, y: e.touches[0].clientY },
                { x: e.touches[1].clientX, y: e.touches[1].clientY }
            );
            initialScale = scale;
        } else if (e.touches.length === 1 && scale > 1) {
            isDragging = true;
            startX = e.touches[0].clientX - posX;
            startY = e.touches[0].clientY - posY;
        }
    });
    
    modalImg.addEventListener('touchmove', function(e) {
        if (e.touches.length === 2) {
            e.preventDefault();
            const touchDistance = getDistance(
                { x: e.touches[0].clientX, y: e.touches[0].clientY },
                { x: e.touches[1].clientX, y: e.touches[1].clientY }
            );
            scale = initialScale * (touchDistance / touchStartDistance);
            updateTransform();
        } else if (e.touches.length === 1 && isDragging && scale > 1) {
            e.preventDefault();
            posX = e.touches[0].clientX - startX;
            posY = e.touches[0].clientY - startY;
            updateTransform();
        }
    });
    
    modalImg.addEventListener('touchend', function() {
        isDragging = false;
    });
    
    // Mouse drag for panning
    modalImg.addEventListener('mousedown', function(e) {
        if (scale > 1) {
            e.preventDefault();
            isDragging = true;
            startX = e.clientX - posX;
            startY = e.clientY - posY;
            modalImg.classList.add('zoomed');
        }
    });
    
    document.addEventListener('mousemove', function(e) {
        if (isDragging) {
            e.preventDefault();
            posX = e.clientX - startX;
            posY = e.clientY - startY;
            updateTransform();
        }
    });
    
    document.addEventListener('mouseup', function() {
        isDragging = false;
        modalImg.classList.remove('zoomed');
    });
    
    // Helper function to update transform
    function updateTransform() {
        // Limit panning to image edges
        const imgRect = modalImg.getBoundingClientRect();
        const containerRect = modalContainer.getBoundingClientRect();
        
        const maxX = Math.max(0, (imgRect.width * scale - containerRect.width) / 2);
        const maxY = Math.max(0, (imgRect.height * scale - containerRect.height) / 2);
        
        posX = Math.min(maxX, Math.max(-maxX, posX));
        posY = Math.min(maxY, Math.max(-maxY, posY));
        
        modalImg.style.transform = `translate(${posX}px, ${posY}px) scale(${scale})`;
    }
    
    // Helper function to calculate distance between two points
    function getDistance(p1, p2) {
        return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
    }
});