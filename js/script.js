// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
   
   // ========== Header Navigation ==========
   let userBox = document.querySelector('.header .header-2 .user-box');
   let navbar = document.querySelector('.header .header-2 .navbar');
   const userBtn = document.querySelector('#user-btn');
   const menuBtn = document.querySelector('#menu-btn');

   if(userBtn && userBox){
      userBtn.addEventListener('click', function(e) {
         e.stopPropagation();
         userBox.classList.toggle('active');
         if(navbar) navbar.classList.remove('active');
      });
   }

   if(menuBtn && navbar){
      menuBtn.addEventListener('click', function(e) {
         e.stopPropagation();
         navbar.classList.toggle('active');
         if(userBox) userBox.classList.remove('active');
      });
   }

   // Close dropdowns when clicking outside
   document.addEventListener('click', function(event) {
      const target = event.target;
      const isUserBtn = userBtn && (userBtn.contains(target) || userBtn === target);
      const isUserBox = userBox && (userBox.contains(target) || userBox === target);
      const isMenuBtn = menuBtn && (menuBtn.contains(target) || menuBtn === target);
      const isNavbar = navbar && (navbar.contains(target) || navbar === target);
      
      if(userBox && !isUserBtn && !isUserBox){
         userBox.classList.remove('active');
      }
      if(navbar && !isMenuBtn && !isNavbar){
         navbar.classList.remove('active');
      }
   });

   // ========== Scroll Effects ==========
   const header = document.querySelector('.header .header-2');
   
   window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      
      // Close dropdowns on scroll
      if(userBox) userBox.classList.remove('active');
      if(navbar) navbar.classList.remove('active');

      // Add fixed header class
      if(currentScroll > 60){
         if(header) header.classList.add('active');
      } else {
         if(header) header.classList.remove('active');
      }

      // Show/hide back to top button
      const scrollTopBtn = document.getElementById('scroll-top');
      if(scrollTopBtn){
         if(currentScroll > 300){
            scrollTopBtn.classList.add('show');
         } else {
            scrollTopBtn.classList.remove('show');
         }
      }
   }, { passive: true });

   // ========== Back to Top Button ==========
   const scrollTopBtn = document.createElement('div');
   scrollTopBtn.id = 'scroll-top';
   scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
   document.body.appendChild(scrollTopBtn);

   scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
         top: 0,
         behavior: 'smooth'
      });
   });

   // ========== Smooth Scroll for Anchor Links ==========
   document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
         const href = this.getAttribute('href');
         if(href !== '#' && href.length > 1){
            const target = document.querySelector(href);
            if(target){
               e.preventDefault();
               target.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
               });
            }
         }
      });
   });

   // ========== Scroll Animation (Fade In) ==========
   if('IntersectionObserver' in window) {
      const observerOptions = {
         threshold: 0.1,
         rootMargin: '0px 0px -50px 0px'
      };

      const observer = new IntersectionObserver(function(entries) {
         entries.forEach(entry => {
            if(entry.isIntersecting){
               entry.target.classList.add('visible');
            }
         });
      }, observerOptions);

      // Observe sections and boxes for fade-in animation
      document.querySelectorAll('section, .products .box-container .box, .reviews .box-container .box, .authors .box-container .box').forEach(el => {
         el.classList.add('fade-in');
         observer.observe(el);
      });
   }

   // ========== Quantity Input Validation (only for add to cart forms) ==========
   document.querySelectorAll('.products .box-container form.box .qty').forEach(input => {
      input.addEventListener('change', function() {
         if(this.value < 1 || !this.value) {
            this.value = 1;
         }
      });
   });

   // ========== Form Validation Enhancement (only for contact/login forms, NOT add to cart) ==========
   document.querySelectorAll('form:not(.box)').forEach(form => {
      const inputs = form.querySelectorAll('input[type="text"], input[type="email"], input[type="password"], textarea');
      
      inputs.forEach(input => {
         input.addEventListener('blur', function() {
            // Basic validation
            if(this.hasAttribute('required') && !this.value.trim()){
               this.style.borderColor = 'var(--red)';
               this.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
            } else {
               this.style.borderColor = '';
               this.style.boxShadow = '';
            }
            
            // Email validation
            if(this.type === 'email' && this.value){
               const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
               if(!emailRegex.test(this.value)){
                  this.style.borderColor = 'var(--red)';
                  this.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
               } else {
                  this.style.borderColor = 'var(--purple)';
                  this.style.boxShadow = '0 0 0 3px rgba(124, 58, 237, 0.1)';
               }
            }
         });
      });
   });

   // ========== Toast Notification System ==========
   function showToast(message, type = 'success') {
      const existingToasts = document.querySelectorAll('.toast');
      existingToasts.forEach(toast => toast.remove());

      const toast = document.createElement('div');
      toast.className = `toast toast-${type}`;
      toast.innerHTML = `
         <div class="toast-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
         </div>
         <button class="toast-close">&times;</button>
      `;
      
      document.body.appendChild(toast);
      
      setTimeout(() => toast.classList.add('show'), 10);
      
      const autoRemove = setTimeout(() => {
         toast.classList.remove('show');
         setTimeout(() => toast.remove(), 300);
      }, 4000);
      
      toast.querySelector('.toast-close').addEventListener('click', () => {
         clearTimeout(autoRemove);
         toast.classList.remove('show');
         setTimeout(() => toast.remove(), 300);
      });
   }

   // Add toast styles dynamically
   const toastStyles = document.createElement('style');
   toastStyles.textContent = `
      .toast {
         position: fixed;
         top: 2rem;
         right: 2rem;
         background: white;
         padding: 1.5rem 2rem;
         border-radius: 1rem;
         box-shadow: 0 10px 25px rgba(0,0,0,0.2);
         display: flex;
         align-items: center;
         justify-content: space-between;
         min-width: 300px;
         z-index: 10001;
         transform: translateX(400px);
         opacity: 0;
         transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }
      .toast.show {
         transform: translateX(0);
         opacity: 1;
      }
      .toast-success { border-left: 4px solid #10b981; }
      .toast-error { border-left: 4px solid #ef4444; }
      .toast-info { border-left: 4px solid #3b82f6; }
      .toast-content {
         display: flex;
         align-items: center;
         gap: 1rem;
         font-size: 1.6rem;
         color: var(--black);
      }
      .toast-content i {
         font-size: 2rem;
      }
      .toast-success .toast-content i { color: #10b981; }
      .toast-error .toast-content i { color: #ef4444; }
      .toast-info .toast-content i { color: #3b82f6; }
      .toast-close {
         background: none;
         border: none;
         font-size: 2.5rem;
         color: var(--light-color);
         cursor: pointer;
         padding: 0;
         margin-left: 2rem;
         line-height: 1;
         transition: color 0.3s;
      }
      .toast-close:hover {
         color: var(--black);
      }
   `;
   document.head.appendChild(toastStyles);

   // Enhance existing message system with toast
   const existingMessages = document.querySelectorAll('.message');
   existingMessages.forEach(message => {
      const messageText = message.querySelector('span')?.textContent || '';
      if(messageText){
         setTimeout(() => {
            const isError = message.classList.contains('error-message') || 
                           messageText.toLowerCase().includes('error') || 
                           messageText.toLowerCase().includes('failed') ||
                           messageText.toLowerCase().includes('incorrect');
            showToast(messageText, isError ? 'error' : 'success');
         }, 500);
      }
   });
});
