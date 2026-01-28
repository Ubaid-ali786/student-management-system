// Premium Authentication System with Animations

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    const registerLink = document.getElementById('registerLink');
    const backToLogin = document.getElementById('backToLogin');
    const loginCard = document.querySelector('.auth-card:not(.register-card)');
    const registerCard = document.getElementById('registerCard');
    const regPassword = document.getElementById('regPassword');
    const confirmPassword = document.getElementById('confirmPassword');
    const strengthBar = document.querySelector('.strength-bar');
    
    // Check if user is already logged in
    checkLoginStatus();
    
    // Add animation class to auth card
    if (loginCard) {
        loginCard.classList.add('animate-fade-in');
    }
    
    // Toggle password visibility with animation
    if (togglePassword) {
        togglePassword.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            // Animate icon change
            this.style.transform = 'scale(0.8)';
            setTimeout(() => {
                this.classList.toggle('fa-eye');
                this.classList.toggle('fa-eye-slash');
                this.style.transform = 'scale(1)';
            }, 150);
        });
    }
    
    // Switch to register form with animation
    if (registerLink) {
        registerLink.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Animate cards
            loginCard.style.animation = 'slideOutLeft 0.6s ease';
            setTimeout(() => {
                loginCard.style.display = 'none';
                registerCard.style.display = 'block';
                registerCard.style.animation = 'slideInFromRight 0.6s ease';
                
                // Add CSS for animations
                const style = document.createElement('style');
                style.textContent = `
                    @keyframes slideOutLeft {
                        from { opacity: 1; transform: translateX(0); }
                        to { opacity: 0; transform: translateX(-30px); }
                    }
                    @keyframes slideInFromRight {
                        from { opacity: 0; transform: translateX(30px); }
                        to { opacity: 1; transform: translateX(0); }
                    }
                `;
                document.head.appendChild(style);
            }, 300);
        });
    }
    
    // Switch back to login form with animation
    if (backToLogin) {
        backToLogin.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Animate cards
            registerCard.style.animation = 'slideOutRight 0.6s ease';
            setTimeout(() => {
                registerCard.style.display = 'none';
                loginCard.style.display = 'block';
                loginCard.style.animation = 'slideInFromLeft 0.6s ease';
                
                // Add CSS for animations
                const style = document.createElement('style');
                style.textContent = `
                    @keyframes slideOutRight {
                        from { opacity: 1; transform: translateX(0); }
                        to { opacity: 0; transform: translateX(30px); }
                    }
                    @keyframes slideInFromLeft {
                        from { opacity: 0; transform: translateX(-30px); }
                        to { opacity: 1; transform: translateX(0); }
                    }
                `;
                document.head.appendChild(style);
            }, 300);
        });
    }
    
    // Password strength indicator with animation
    if (regPassword) {
        regPassword.addEventListener('input', function() {
            const password = this.value;
            let strength = 0;
            
            // Check password length
            if (password.length >= 8) strength += 25;
            
            // Check for lowercase letters
            if (/[a-z]/.test(password)) strength += 25;
            
            // Check for uppercase letters
            if (/[A-Z]/.test(password)) strength += 25;
            
            // Check for numbers and special characters
            if (/[0-9]/.test(password)) strength += 15;
            if (/[^A-Za-z0-9]/.test(password)) strength += 10;
            
            // Update strength bar with animation
            strengthBar.style.width = strength + '%';
            
            // Update color based on strength with smooth transition
            if (strength <= 25) {
                strengthBar.style.background = 'linear-gradient(90deg, #ff6b6b, #ff9f43)';
            } else if (strength <= 50) {
                strengthBar.style.background = 'linear-gradient(90deg, #ff9f43, #feca57)';
            } else if (strength <= 75) {
                strengthBar.style.background = 'linear-gradient(90deg, #feca57, #1dd1a1)';
            } else {
                strengthBar.style.background = 'linear-gradient(90deg, #1dd1a1, #10ac84)';
                // Add pulse animation for strong password
                strengthBar.style.animation = 'pulseGlow 1s infinite';
            }
        });
    }
    
    // Handle login form submission with animation
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value;
            const rememberMe = document.getElementById('rememberMe').checked;
            
            // Simple validation
            if (!username || !password) {
                showAuthMessage('Please fill in all fields', 'error');
                shakeForm(loginForm);
                return;
            }
            
            // Show loading animation
            const submitBtn = this.querySelector('.btn-auth');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
            submitBtn.classList.add('loading');
            
            // Simulate API call with delay
            setTimeout(() => {
                // Demo credentials check
                if (username === 'student' && password === 'password123') {
                    // Login successful
                    showAuthMessage('Login successful! Redirecting...', 'success');
                    loginUser(username, rememberMe);
                } else {
                    // Check if user exists in localStorage
                    const users = JSON.parse(localStorage.getItem('users')) || [];
                    const user = users.find(u => u.username === username && u.password === password);
                    
                    if (user) {
                        showAuthMessage('Login successful! Redirecting...', 'success');
                        loginUser(username, rememberMe);
                    } else {
                        showAuthMessage('Invalid username or password', 'error');
                        shakeForm(loginForm);
                        
                        // Reset button
                        submitBtn.innerHTML = originalText;
                        submitBtn.classList.remove('loading');
                    }
                }
            }, 1500);
        });
    }
    
    // Handle registration form submission with animation
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('regUsername').value.trim();
            const email = document.getElementById('regEmail').value.trim();
            const password = document.getElementById('regPassword').value;
            const confirmPass = document.getElementById('confirmPassword').value;
            
            // Validation
            if (!username || !email || !password || !confirmPass) {
                showAuthMessage('Please fill in all fields', 'error');
                shakeForm(registerForm);
                return;
            }
            
            if (password !== confirmPass) {
                showAuthMessage('Passwords do not match', 'error');
                shakePasswordFields();
                return;
            }
            
            if (password.length < 8) {
                showAuthMessage('Password must be at least 8 characters long', 'error');
                return;
            }
            
            // Show loading animation
            const submitBtn = this.querySelector('.btn-auth');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
            submitBtn.classList.add('loading');
            
            // Check if username already exists
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const userExists = users.some(u => u.username === username);
            
            if (userExists) {
                showAuthMessage('Username already exists', 'error');
                submitBtn.innerHTML = originalText;
                submitBtn.classList.remove('loading');
                return;
            }
            
            // Simulate API call
            setTimeout(() => {
                // Create new user
                const newUser = {
                    username: username,
                    email: email,
                    password: password,
                    createdAt: new Date().toISOString(),
                    avatar: username.charAt(0).toUpperCase()
                };
                
                users.push(newUser);
                localStorage.setItem('users', JSON.stringify(users));
                
                // Show success message with confetti effect
                showAuthMessage('Account created successfully!', 'success');
                createConfetti();
                
                // Switch back to login form after 2 seconds
                setTimeout(() => {
                    registerCard.style.animation = 'slideOutRight 0.6s ease';
                    setTimeout(() => {
                        registerCard.style.display = 'none';
                        loginCard.style.display = 'block';
                        loginCard.style.animation = 'slideInFromLeft 0.6s ease';
                        registerForm.reset();
                        strengthBar.style.width = '0%';
                        submitBtn.innerHTML = originalText;
                        submitBtn.classList.remove('loading');
                    }, 300);
                }, 2000);
            }, 1500);
        });
    }
    
    // Function to handle user login
    function loginUser(username, rememberMe) {
        // Create user session
        const userSession = {
            username: username,
            isLoggedIn: true,
            loginTime: new Date().toISOString(),
            avatar: username.charAt(0).toUpperCase()
        };
        
        // Store session in localStorage or sessionStorage
        if (rememberMe) {
            localStorage.setItem('userSession', JSON.stringify(userSession));
        } else {
            sessionStorage.setItem('userSession', JSON.stringify(userSession));
        }
        
        // Create success animation
        const loginCard = document.querySelector('.auth-card:not(.register-card)');
        loginCard.style.animation = 'zoomOut 0.8s ease';
        
        // Redirect to dashboard after animation
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 800);
        
        // Add zoomOut animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes zoomOut {
                from {
                    opacity: 1;
                    transform: scale(1);
                }
                to {
                    opacity: 0;
                    transform: scale(0.8);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Function to check login status
    function checkLoginStatus() {
        const userSession = JSON.parse(localStorage.getItem('userSession')) || 
                           JSON.parse(sessionStorage.getItem('userSession'));
        
        // If user is already logged in and trying to access login page, redirect to dashboard
        if (userSession && userSession.isLoggedIn && window.location.pathname.endsWith('index.html')) {
            window.location.href = 'dashboard.html';
        }
    }
    
    // Function to show animated auth messages
    function showAuthMessage(message, type) {
        // Remove any existing messages
        const existingMessage = document.querySelector('.auth-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create message element
        const messageDiv = document.createElement('div');
        messageDiv.className = `auth-message ${type}`;
        
        // Set icon based on message type
        let icon = 'fa-info-circle';
        if (type === 'success') icon = 'fa-check-circle';
        if (type === 'error') icon = 'fa-exclamation-circle';
        
        messageDiv.innerHTML = `
            <i class="fas ${icon}"></i>
            <span>${message}</span>
        `;
        
        // Add message to page with animation
        const authCard = document.querySelector('.auth-card:not([style*="display: none"])');
        if (authCard) {
            const authForm = authCard.querySelector('.auth-form');
            authCard.insertBefore(messageDiv, authForm);
            
            // Animate message
            messageDiv.style.animation = 'slideInFromTop 0.3s ease';
        }
        
        // Remove message after 5 seconds
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.style.animation = 'slideOutTop 0.3s ease';
                setTimeout(() => {
                    if (messageDiv.parentNode) {
                        messageDiv.remove();
                    }
                }, 300);
            }
        }, 5000);
    }
    
    // Function to shake form on error
    function shakeForm(form) {
        form.style.animation = 'shake 0.5s ease';
        setTimeout(() => {
            form.style.animation = '';
        }, 500);
        
        // Add shake animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
                20%, 40%, 60%, 80% { transform: translateX(5px); }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Function to shake password fields
    function shakePasswordFields() {
        const passwordFields = [regPassword, confirmPassword];
        passwordFields.forEach(field => {
            if (field) {
                field.style.animation = 'shake 0.5s ease';
                setTimeout(() => {
                    field.style.animation = '';
                }, 500);
            }
        });
    }
    
    // Function to create confetti effect
    function createConfetti() {
        const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'];
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = '50%';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.zIndex = '9999';
            confetti.style.pointerEvents = 'none';
            
            document.body.appendChild(confetti);
            
            // Animate confetti
            const animation = confetti.animate([
                { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                { transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
            ], {
                duration: 1000 + Math.random() * 1000,
                easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
            });
            
            // Remove confetti after animation
            animation.onfinish = () => confetti.remove();
        }
    }
    
    // Add floating label effect to form inputs
    const formInputs = document.querySelectorAll('.auth-form input');
    formInputs.forEach(input => {
        // Add focus effect
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
        
        // Add ripple effect on click
        input.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.backgroundColor = 'rgba(102, 126, 234, 0.3)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.parentElement.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add CSS for ripple effect
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        .form-group {
            position: relative;
            overflow: hidden;
        }
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(102, 126, 234, 0.3);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        }
    `;
    document.head.appendChild(rippleStyle);
    
    // Initialize form with demo credentials
    setTimeout(() => {
        document.getElementById('username').value = 'student';
        document.getElementById('password').value = 'password123';
        
        // Add typing animation effect
        const usernameInput = document.getElementById('username');
        const passwordInput = document.getElementById('password');
        
        if (usernameInput && passwordInput) {
            // Clear inputs
            usernameInput.value = '';
            passwordInput.value = '';
            
            // Type demo credentials with animation
            typeEffect(usernameInput, 'student', () => {
                typeEffect(passwordInput, 'password123');
            });
        }
    }, 1000);
    
    // Typing effect function
    function typeEffect(element, text, callback) {
        let i = 0;
        element.focus();
        
        function typeChar() {
            if (i < text.length) {
                element.value += text.charAt(i);
                i++;
                setTimeout(typeChar, 50);
            } else if (callback) {
                setTimeout(callback, 300);
            }
        }
        
        typeChar();
    }
});