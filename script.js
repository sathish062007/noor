/**
 * Lumisight Optometry Clinic - Master JavaScript
 * Doctor: Dr. Noor Mohammad, Optometry Specialist
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. DOM Element Selection
  const header = document.getElementById('header');
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  const appointmentForm = document.getElementById('appointmentForm');
  const dateInput = document.getElementById('preferredDate');
  
  const successModal = document.getElementById('successModal');
  const closeModalBtn = document.getElementById('closeModalBtn');

  const claritySlider = document.getElementById('claritySlider');
  const eyeChartSim = document.getElementById('eyeChartSim');

  // 2. Set Minimum Selectable Date to Today
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  // 3. Vision Simulator Clarity Slider
  if (claritySlider && eyeChartSim) {
    claritySlider.addEventListener('input', (e) => {
      const val = e.target.value; // 0 to 10
      const blurPx = ((10 - val) * 0.6).toFixed(1);
      eyeChartSim.style.filter = `blur(${blurPx}px)`;
    });
  }

  // 4. Header Scroll Effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 5. Mobile Navigation Menu Toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const isExpanded = navMenu.classList.contains('active');
      mobileToggle.setAttribute('aria-expanded', isExpanded);
    });
  }

  // Close mobile menu when a nav link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
      }
    });
  });

  // 6. FAQ Accordion Logic
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const headerBtn = item.querySelector('.faq-header');
    headerBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');
      
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherContent = otherItem.querySelector('.faq-content');
        if (otherContent) otherContent.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('active');
        const content = item.querySelector('.faq-content');
        if (content) content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  // 7. Form Field Error Display Helpers
  const setError = (input, message) => {
    const formGroup = input.closest('.form-group');
    input.classList.add('error');
    let errorDisplay = formGroup.querySelector('.error-message');
    if (!errorDisplay) {
      errorDisplay = document.createElement('span');
      errorDisplay.className = 'error-message';
      formGroup.appendChild(errorDisplay);
    }
    errorDisplay.textContent = message;
    errorDisplay.style.display = 'block';
  };

  const clearError = (input) => {
    const formGroup = input.closest('.form-group');
    input.classList.remove('error');
    const errorDisplay = formGroup.querySelector('.error-message');
    if (errorDisplay) {
      errorDisplay.style.display = 'none';
    }
  };

  const formInputs = appointmentForm ? appointmentForm.querySelectorAll('input, select, textarea') : [];
  formInputs.forEach(input => {
    input.addEventListener('input', () => clearError(input));
    input.addEventListener('change', () => clearError(input));
  });

  const isValidEmail = (email) => {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  };

  const isValidPhone = (phone) => {
    const digits = phone.replace(/\D/g, '');
    return digits.length >= 7;
  };

  // 8. Appointment Form Submission Handler (WhatsApp Integration)
  if (appointmentForm) {
    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;

      // Validate Name
      const nameInput = document.getElementById('fullName');
      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        setError(nameInput, 'Please enter your full name (at least 2 characters).');
        isValid = false;
      } else {
        clearError(nameInput);
      }

      // Validate Phone
      const phoneInput = document.getElementById('phoneNumber');
      if (!phoneInput.value.trim() || !isValidPhone(phoneInput.value)) {
        setError(phoneInput, 'Please enter a valid phone number.');
        isValid = false;
      } else {
        clearError(phoneInput);
      }

      // Validate Email
      const emailInput = document.getElementById('emailAddress');
      if (!emailInput.value.trim() || !isValidEmail(emailInput.value)) {
        setError(emailInput, 'Please enter a valid email address.');
        isValid = false;
      } else {
        clearError(emailInput);
      }

      // Validate Date
      const dateVal = dateInput.value;
      if (!dateVal) {
        setError(dateInput, 'Please select your preferred date.');
        isValid = false;
      } else {
        const selectedDate = new Date(dateVal);
        const todayDate = new Date();
        todayDate.setHours(0, 0, 0, 0);

        if (selectedDate < todayDate) {
          setError(dateInput, 'Please select a date in the future.');
          isValid = false;
        } else {
          clearError(dateInput);
        }
      }

      // Validate Time Slot
      const timeInput = document.getElementById('preferredTime');
      if (!timeInput.value) {
        setError(timeInput, 'Please select a preferred time slot.');
        isValid = false;
      } else {
        clearError(timeInput);
      }

      // Validate Service
      const serviceInput = document.getElementById('serviceRequired');
      if (!serviceInput.value) {
        setError(serviceInput, 'Please select an optometry service.');
        isValid = false;
      } else {
        clearError(serviceInput);
      }

      // On valid form submission
      if (isValid) {
        // Generate random confirmation code
        const refCode = 'LUMI-' + Math.floor(10000 + Math.random() * 90000);
        const nameVal = nameInput.value.trim();
        const phoneVal = phoneInput.value.trim();
        const emailVal = emailInput.value.trim();
        const formattedDate = new Date(dateVal).toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        });
        const timeVal = timeInput.options[timeInput.selectedIndex].text;
        const serviceVal = serviceInput.options[serviceInput.selectedIndex].text;
        const notesVal = document.getElementById('message') ? document.getElementById('message').value.trim() : '';

        // Populate modal receipt summary
        document.getElementById('summaryRef').textContent = refCode;
        document.getElementById('summaryName').textContent = nameVal;
        document.getElementById('summaryDate').textContent = formattedDate;
        document.getElementById('summaryTime').textContent = timeVal;
        document.getElementById('summaryService').textContent = serviceVal;

        // Build WhatsApp Message String
        let waMessage = `🏥 *Lumisight Optometry Clinic - New Appointment Booking*\n\n` +
          `📌 *Ref Code:* ${refCode}\n` +
          `👤 *Patient Name:* ${nameVal}\n` +
          `📞 *Phone:* ${phoneVal}\n` +
          `✉️ *Email:* ${emailVal}\n` +
          `📅 *Preferred Date:* ${formattedDate}\n` +
          `⏰ *Preferred Time:* ${timeVal}\n` +
          `🩺 *Service:* ${serviceVal}\n`;

        if (notesVal) {
          waMessage += `📝 *Notes:* ${notesVal}\n`;
        }
        waMessage += `\nThank you!`;

        const encodedMessage = encodeURIComponent(waMessage);

        // WhatsApp URLs for +91 9345679091 and +91 8838303167
        const waUrl1 = `https://api.whatsapp.com/send?phone=919345679091&text=${encodedMessage}`;
        const waUrl2 = `https://api.whatsapp.com/send?phone=918838303167&text=${encodedMessage}`;

        // Bind WhatsApp links to modal action buttons
        const btnWa1 = document.getElementById('btnWa1');
        const btnWa2 = document.getElementById('btnWa2');
        if (btnWa1) btnWa1.href = waUrl1;
        if (btnWa2) btnWa2.href = waUrl2;

        // Auto-open WhatsApp for primary number 1 (+91 9345679091)
        window.open(waUrl1, '_blank');

        // Show Modal Popup
        if (successModal) {
          successModal.classList.add('active');
        }

        // Reset form
        appointmentForm.reset();
      }
    });
  }

  // 9. Modal Close Handler
  if (closeModalBtn && successModal) {
    closeModalBtn.addEventListener('click', () => {
      successModal.classList.remove('active');
    });

    successModal.addEventListener('click', (e) => {
      if (e.target === successModal) {
        successModal.classList.remove('active');
      }
    });
  }

  // 10. Service Card Auto Booking Pre-fill
  const serviceLinks = document.querySelectorAll('.service-link[data-service]');
  serviceLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const serviceName = link.getAttribute('data-service');
      const serviceInput = document.getElementById('serviceRequired');
      if (serviceInput && serviceName) {
        for (let i = 0; i < serviceInput.options.length; i++) {
          if (serviceInput.options[i].value === serviceName) {
            serviceInput.selectedIndex = i;
            break;
          }
        }
      }
    });
  });

  // 11. Smooth Scroll Active Link Highlight
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      
      const link = document.querySelector(`.nav-menu a[href*=${sectionId}]`);
      if (link) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    });
  });
});
