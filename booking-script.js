// Booking Form JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('deliveryForm');
    const steps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const submitBtn = document.getElementById('submitBtn');
    const successMessage = document.getElementById('successMessage');
    
    let currentStep = 1;
    const totalSteps = 4;

    // Initialize form
    initializeForm();
    
    // Check for success parameter from Formspree
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('success') === 'true') {
        showSuccessMessage();
    }

    function initializeForm() {
        updateProgress();
        updateNavigation();
        addFormAnimations();
        addInputAnimations();
    }

    // Progress Management
    function updateProgress() {
        progressSteps.forEach((step, index) => {
            const stepNumber = index + 1;
            step.classList.remove('active', 'completed');
            
            if (stepNumber < currentStep) {
                step.classList.add('completed');
            } else if (stepNumber === currentStep) {
                step.classList.add('active');
            }
        });
    }

    function updateNavigation() {
        // Show/hide navigation buttons
        prevBtn.style.display = currentStep > 1 ? 'block' : 'none';
        nextBtn.style.display = currentStep < totalSteps ? 'block' : 'none';
        submitBtn.style.display = currentStep === totalSteps ? 'block' : 'none';

        // Update button text
        if (currentStep === totalSteps) {
            nextBtn.textContent = 'Review';
        } else if (currentStep === totalSteps - 1) {
            nextBtn.textContent = 'Submit';
        } else {
            nextBtn.textContent = 'Next';
        }
    }

    // Step Navigation
    function showStep(stepNumber) {
        steps.forEach((step, index) => {
            step.classList.remove('active');
            if (index + 1 === stepNumber) {
                step.classList.add('active');
                // Add entrance animation
                step.style.animation = 'fadeIn 0.5s ease';
            }
        });
        currentStep = stepNumber;
        updateProgress();
        updateNavigation();
        
        // Scroll to top of form
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Form Validation
    function validateStep(stepNumber) {
        const currentStepElement = document.querySelector(`[data-step="${stepNumber}"]`);
        const inputs = currentStepElement.querySelectorAll('input[required], select[required], textarea[required]');
        let isValid = true;

        inputs.forEach(input => {
            const formGroup = input.closest('.form-group');
            formGroup.classList.remove('error');
            
            // Remove existing error message
            const existingError = formGroup.querySelector('.error-message');
            if (existingError) {
                existingError.remove();
            }

            if (!input.value.trim()) {
                formGroup.classList.add('error');
                showError(formGroup, 'This field is required');
                isValid = false;
            } else if (input.type === 'email' && !isValidEmail(input.value)) {
                formGroup.classList.add('error');
                showError(formGroup, 'Please enter a valid email address');
                isValid = false;
            } else if (input.type === 'tel' && !isValidPhone(input.value)) {
                formGroup.classList.add('error');
                showError(formGroup, 'Please enter a valid phone number');
                isValid = false;
            }
        });

        return isValid;
    }

    function showError(formGroup, message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        formGroup.appendChild(errorDiv);
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function isValidPhone(phone) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
    }

    // Review Generation
    function generateReview() {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        // Personal Information Review
        const personalReview = document.getElementById('personalReview');
        personalReview.innerHTML = `
            <div class="review-item">
                <span class="review-label">Name:</span>
                <span class="review-value">${data.firstName} ${data.lastName}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Email:</span>
                <span class="review-value">${data.email}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Phone:</span>
                <span class="review-value">${data.phone}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Company:</span>
                <span class="review-value">${data.company || 'Not provided'}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Account Type:</span>
                <span class="review-value">${data.accountType}</span>
            </div>
        `;

        // Package Details Review
        const packageReview = document.getElementById('packageReview');
        packageReview.innerHTML = `
            <div class="review-item">
                <span class="review-label">Package Type:</span>
                <span class="review-value">${data.packageType}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Weight:</span>
                <span class="review-value">${data.weight} kg</span>
            </div>
            <div class="review-item">
                <span class="review-label">Dimensions:</span>
                <span class="review-value">${data.length || 'N/A'} x ${data.width || 'N/A'} x ${data.height || 'N/A'} cm</span>
            </div>
            <div class="review-item">
                <span class="review-label">Value:</span>
                <span class="review-value">$${data.value || 'Not declared'}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Description:</span>
                <span class="review-value">${data.description || 'No description provided'}</span>
            </div>
        `;

        // Delivery Information Review
        const deliveryReview = document.getElementById('deliveryReview');
        deliveryReview.innerHTML = `
            <div class="review-item">
                <span class="review-label">Pickup Date:</span>
                <span class="review-value">${formatDate(data.pickupDate)}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Pickup Time:</span>
                <span class="review-value">${formatTime(data.pickupTime)}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Delivery Type:</span>
                <span class="review-value">${data.deliveryType}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Pickup Address:</span>
                <span class="review-value">${data.pickupAddress}, ${data.pickupCity}, ${data.pickupState} ${data.pickupZip}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Delivery Address:</span>
                <span class="review-value">${data.deliveryAddress}, ${data.deliveryCity}, ${data.deliveryState} ${data.deliveryZip}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Special Instructions:</span>
                <span class="review-value">${data.specialInstructions || 'None'}</span>
            </div>
        `;
    }

    function formatDate(dateString) {
        if (!dateString) return 'Not selected';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    }

    function formatTime(timeString) {
        if (!timeString) return 'Not selected';
        const [hours, minutes] = timeString.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour % 12 || 12;
        return `${displayHour}:${minutes} ${ampm}`;
    }

    // Form Animations
    function addFormAnimations() {
        // Add loading animation to form container
        const formContainer = document.querySelector('.form-container');
        
        // Intersection Observer for scroll animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        observer.observe(formContainer);
    }

    function addInputAnimations() {
        const inputs = document.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            // Add focus animations
            input.addEventListener('focus', function() {
                const formGroup = this.closest('.form-group');
                formGroup.style.transform = 'translateY(-2px)';
                formGroup.style.transition = 'all 0.3s ease';
            });

            input.addEventListener('blur', function() {
                const formGroup = this.closest('.form-group');
                formGroup.style.transform = 'translateY(0)';
            });

            // Add typing animation
            input.addEventListener('input', function() {
                const formGroup = this.closest('.form-group');
                formGroup.classList.add('typing');
                
                setTimeout(() => {
                    formGroup.classList.remove('typing');
                }, 100);
            });
        });
    }

    // Event Listeners
    nextBtn.addEventListener('click', function() {
        if (validateStep(currentStep)) {
            if (currentStep === totalSteps - 1) {
                generateReview();
            }
            showStep(currentStep + 1);
        }
    });

    prevBtn.addEventListener('click', function() {
        showStep(currentStep - 1);
    });

    // Form Submission
    form.addEventListener('submit', function(e) {
        if (validateStep(currentStep)) {
            // Add loading animation
            form.classList.add('form-loading');
            
            // Form will submit to Formspree automatically
            // The success message will be shown after Formspree processes the form
            // For now, we'll show success immediately (Formspree will handle the actual submission)
            setTimeout(() => {
                form.classList.remove('form-loading');
                showSuccessMessage();
            }, 1000);
        } else {
            e.preventDefault();
        }
    });

    function showSuccessMessage() {
        successMessage.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Add confetti animation
        createConfetti();
    }

    function createConfetti() {
        const colors = ['#FF6B00', '#ff8533', '#0A2342', '#1a3a5c'];
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                top: -10px;
                left: ${Math.random() * 100}vw;
                z-index: 1001;
                animation: confettiFall ${2 + Math.random() * 3}s linear forwards;
                pointer-events: none;
            `;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }
    }

    // Add confetti animation CSS
    const confettiStyle = document.createElement('style');
    confettiStyle.textContent = `
        @keyframes confettiFall {
            to {
                transform: translateY(100vh) rotate(720deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(confettiStyle);

    // Progress Step Click Navigation
    progressSteps.forEach((step, index) => {
        step.addEventListener('click', function() {
            const stepNumber = index + 1;
            if (stepNumber <= currentStep || stepNumber === 1) {
                showStep(stepNumber);
            }
        });
    });

    // Auto-save form data to localStorage
    function autoSave() {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        localStorage.setItem('deliveryFormData', JSON.stringify(data));
    }

    // Load saved form data
    function loadSavedData() {
        const savedData = localStorage.getItem('deliveryFormData');
        if (savedData) {
            const data = JSON.parse(savedData);
            Object.keys(data).forEach(key => {
                const input = form.querySelector(`[name="${key}"]`);
                if (input) {
                    input.value = data[key];
                }
            });
        }
    }

    // Add auto-save on input change
    form.addEventListener('input', autoSave);
    form.addEventListener('change', autoSave);

    // Load saved data on page load
    loadSavedData();

    // Clear saved data on successful submission
    function clearSavedData() {
        localStorage.removeItem('deliveryFormData');
    }

    // Update the success message to clear saved data
    const originalShowSuccessMessage = showSuccessMessage;
    showSuccessMessage = function() {
        clearSavedData();
        originalShowSuccessMessage();
    };
});

// Add typing animation CSS
const typingStyle = document.createElement('style');
typingStyle.textContent = `
    .form-group.typing {
        transform: scale(1.02);
        transition: all 0.1s ease;
    }
    
    .form-group.typing .input-animation {
        opacity: 1;
        transform: scaleX(1);
        background: linear-gradient(90deg, #FF6B00, #ff8533);
    }
`;
document.head.appendChild(typingStyle);
