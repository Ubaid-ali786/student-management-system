// Profile Management for College Project Website

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    checkAuth();
    
    // Initialize profile page
    initProfile();
    
    // DOM Elements
    const editProfileBtn = document.getElementById('editProfileBtn');
    const editProfileModal = document.getElementById('editProfileModal');
    const closeEditModal = document.getElementById('closeEditModal');
    const cancelEditBtn = document.getElementById('cancelEditBtn');
    const editProfileForm = document.getElementById('editProfileForm');
    const changePasswordBtn = document.getElementById('changePasswordBtn');
    const notificationSettingsBtn = document.getElementById('notificationSettingsBtn');
    const privacySettingsBtn = document.getElementById('privacySettingsBtn');
    
    // Event Listeners
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', openEditProfileModal);
    }
    
    if (closeEditModal) {
        closeEditModal.addEventListener('click', closeEditModalFunc);
    }
    
    if (cancelEditBtn) {
        cancelEditBtn.addEventListener('click', closeEditModalFunc);
    }
    
    if (editProfileForm) {
        editProfileForm.addEventListener('submit', handleProfileUpdate);
    }
    
    if (changePasswordBtn) {
        changePasswordBtn.addEventListener('click', showChangePasswordModal);
    }
    
    if (notificationSettingsBtn) {
        notificationSettingsBtn.addEventListener('click', showNotificationSettings);
    }
    
    if (privacySettingsBtn) {
        privacySettingsBtn.addEventListener('click', showPrivacySettings);
    }
    
    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            logoutUser();
        });
    }
    
    // Function to check authentication
    function checkAuth() {
        const userSession = JSON.parse(localStorage.getItem('userSession')) || 
                           JSON.parse(sessionStorage.getItem('userSession'));
        
        // Redirect to login if not authenticated
        if (!userSession || !userSession.isLoggedIn) {
            window.location.href = 'index.html';
            return;
        }
        
        // Display username
        const usernameDisplay = document.getElementById('usernameDisplay');
        const userAvatar = document.getElementById('userAvatar');
        const profileAvatar = document.getElementById('profileAvatar');
        const profileName = document.getElementById('profileName');
        const userName = document.getElementById('userName');
        
        if (usernameDisplay) {
            usernameDisplay.textContent = userSession.username;
        }
        
        if (userAvatar) {
            userAvatar.textContent = userSession.username.charAt(0).toUpperCase();
        }
        
        if (profileAvatar) {
            profileAvatar.textContent = userSession.username.charAt(0).toUpperCase();
        }
        
        if (profileName) {
            profileName.textContent = userSession.username;
        }
        
        if (userName) {
            userName.textContent = userSession.username;
        }
    }
    
    // Function to initialize profile page
    function initProfile() {
        // Set current date
        setCurrentDate();
        
        // Load user profile data
        loadProfileData();
        
        // Load user statistics
        loadUserStatistics();
    }
    
    // Function to set current date
    function setCurrentDate() {
        const dateElement = document.getElementById('currentDate');
        if (dateElement) {
            const now = new Date();
            const options = { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            };
            dateElement.textContent = now.toLocaleDateString('en-US', options);
        }
    }
    
    // Function to load user profile data
    function loadProfileData() {
        // Get user session
        const userSession = JSON.parse(localStorage.getItem('userSession')) || 
                           JSON.parse(sessionStorage.getItem('userSession'));
        
        // Get user profile from localStorage
        const userProfiles = JSON.parse(localStorage.getItem('userProfiles')) || {};
        const username = userSession ? userSession.username : 'student';
        const userProfile = userProfiles[username] || getDefaultProfile(username);
        
        // Update profile fields
        document.getElementById('fullName').textContent = userProfile.fullName;
        document.getElementById('userName').textContent = userProfile.username;
        document.getElementById('userEmail').textContent = userProfile.email;
        document.getElementById('studentId').textContent = userProfile.studentId;
        document.getElementById('department').textContent = userProfile.department;
        document.getElementById('semester').textContent = userProfile.semester;
        document.getElementById('memberSince').textContent = userProfile.memberSince;
        document.getElementById('lastLogin').textContent = userProfile.lastLogin;
        
        // Update profile name in header
        document.getElementById('profileName').textContent = userProfile.fullName;
        document.getElementById('profileAvatar').textContent = userProfile.fullName.charAt(0).toUpperCase();
    }
    
    // Function to get default profile data
    function getDefaultProfile(username) {
        return {
            username: username,
            fullName: username === 'student' ? 'Student User' : username.charAt(0).toUpperCase() + username.slice(1),
            email: username + '@college.edu',
            studentId: 'CS2023001',
            department: 'Computer Science',
            semester: '6th',
            memberSince: 'October 2023',
            lastLogin: 'Today'
        };
    }
    
    // Function to load user statistics
    function loadUserStatistics() {
        // Get data from localStorage
        const projects = JSON.parse(localStorage.getItem('projects')) || [];
        const dataEntries = JSON.parse(localStorage.getItem('dataEntries')) || [];
        
        // Update statistics
        document.getElementById('totalProjectsCount').textContent = projects.length;
        document.getElementById('dataEntriesCount').textContent = dataEntries.length;
    }
    
    // Function to open edit profile modal
    function openEditProfileModal() {
        // Get current profile data
        const userSession = JSON.parse(localStorage.getItem('userSession')) || 
                           JSON.parse(sessionStorage.getItem('userSession'));
        const username = userSession ? userSession.username : 'student';
        const userProfiles = JSON.parse(localStorage.getItem('userProfiles')) || {};
        const userProfile = userProfiles[username] || getDefaultProfile(username);
        
        // Populate form fields
        document.getElementById('editFullName').value = userProfile.fullName;
        document.getElementById('editEmail').value = userProfile.email;
        document.getElementById('editStudentId').value = userProfile.studentId;
        document.getElementById('editDepartment').value = userProfile.department;
        document.getElementById('editSemester').value = userProfile.semester;
        
        // Show modal
        editProfileModal.style.display = 'flex';
    }
    
    // Function to close edit modal
    function closeEditModalFunc() {
        editProfileModal.style.display = 'none';
    }
    
    // Function to handle profile update
    function handleProfileUpdate(e) {
        e.preventDefault();
        
        // Get form values
        const fullName = document.getElementById('editFullName').value.trim();
        const email = document.getElementById('editEmail').value.trim();
        const studentId = document.getElementById('editStudentId').value.trim();
        const department = document.getElementById('editDepartment').value.trim();
        const semester = document.getElementById('editSemester').value;
        
        // Validate form
        if (!fullName || !email) {
            showAlert('Please fill in all required fields', 'error');
            return;
        }
        
        // Get user session
        const userSession = JSON.parse(localStorage.getItem('userSession')) || 
                           JSON.parse(sessionStorage.getItem('userSession'));
        const username = userSession ? userSession.username : 'student';
        
        // Get existing profiles or create empty object
        const userProfiles = JSON.parse(localStorage.getItem('userProfiles')) || {};
        
        // Update profile
        userProfiles[username] = {
            username: username,
            fullName: fullName,
            email: email,
            studentId: studentId,
            department: department,
            semester: semester,
            memberSince: userProfiles[username] ? userProfiles[username].memberSince : 'October 2023',
            lastLogin: 'Today'
        };
        
        // Save to localStorage
        localStorage.setItem('userProfiles', JSON.stringify(userProfiles));
        
        // Show success message
        showAlert('Profile updated successfully!', 'success');
        
        // Close modal
        closeEditModalFunc();
        
        // Reload profile data
        loadProfileData();
    }
    
    // Function to show change password modal
    function showChangePasswordModal() {
        // Create modal for changing password
        const passwordModal = document.createElement('div');
        passwordModal.className = 'modal';
        passwordModal.style.display = 'flex';
        
        passwordModal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Change Password</h3>
                    <button class="close-modal" onclick="this.closest('.modal').remove()">&times;</button>
                </div>
                <form id="changePasswordForm">
                    <div class="modal-body">
                        <div class="form-group">
                            <label for="currentPassword">Current Password</label>
                            <input type="password" id="currentPassword" placeholder="Enter current password" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="newPassword">New Password</label>
                            <input type="password" id="newPassword" placeholder="Enter new password" required>
                            <div class="password-strength mt-1">
                                <div class="strength-bar" id="passwordStrengthBar"></div>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label for="confirmNewPassword">Confirm New Password</label>
                            <input type="password" id="confirmNewPassword" placeholder="Confirm new password" required>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-outline" onclick="this.closest('.modal').remove()">Cancel</button>
                        <button type="submit" class="btn">Update Password</button>
                    </div>
                </form>
            </div>
        `;
        
        document.body.appendChild(passwordModal);
        
        // Add event listener for password strength
        const newPasswordInput = document.getElementById('newPassword');
        const strengthBar = document.getElementById('passwordStrengthBar');
        
        if (newPasswordInput && strengthBar) {
            newPasswordInput.addEventListener('input', function() {
                const password = this.value;
                let strength = 0;
                
                // Check password length
                if (password.length >= 8) strength += 25;
                
                // Check for lowercase letters
                if (/[a-z]/.test(password)) strength += 25;
                
                // Check for uppercase letters
                if (/[A-Z]/.test(password)) strength += 25;
                
                // Check for numbers and special characters
                if (/[0-9]/.test(password) || /[^A-Za-z0-9]/.test(password)) strength += 25;
                
                // Update strength bar
                strengthBar.style.width = strength + '%';
                
                // Update color based on strength
                if (strength <= 25) {
                    strengthBar.style.backgroundColor = '#ef4444'; // Red
                } else if (strength <= 50) {
                    strengthBar.style.backgroundColor = '#f59e0b'; // Orange
                } else if (strength <= 75) {
                    strengthBar.style.backgroundColor = '#3b82f6'; // Blue
                } else {
                    strengthBar.style.backgroundColor = '#10b981'; // Green
                }
            });
        }
        
        // Add event listener for form submission
        const changePasswordForm = document.getElementById('changePasswordForm');
        if (changePasswordForm) {
            changePasswordForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const currentPassword = document.getElementById('currentPassword').value;
                const newPassword = document.getElementById('newPassword').value;
                const confirmNewPassword = document.getElementById('confirmNewPassword').value;
                
                // Validate form
                if (!currentPassword || !newPassword || !confirmNewPassword) {
                    showAlert('Please fill in all fields', 'error');
                    return;
                }
                
                if (newPassword !== confirmNewPassword) {
                    showAlert('New passwords do not match', 'error');
                    return;
                }
                
                if (newPassword.length < 8) {
                    showAlert('New password must be at least 8 characters long', 'error');
                    return;
                }
                
                // Get user session
                const userSession = JSON.parse(localStorage.getItem('userSession')) || 
                                   JSON.parse(sessionStorage.getItem('userSession'));
                const username = userSession ? userSession.username : 'student';
                
                // Get users from localStorage
                const users = JSON.parse(localStorage.getItem('users')) || [];
                
                // For demo user, just show success
                if (username === 'student') {
                    showAlert('Password updated successfully!', 'success');
                    passwordModal.remove();
                    return;
                }
                
                // Find user and update password
                const userIndex = users.findIndex(u => u.username === username);
                
                if (userIndex !== -1) {
                    // In a real app, you would verify current password first
                    users[userIndex].password = newPassword;
                    localStorage.setItem('users', JSON.stringify(users));
                    
                    showAlert('Password updated successfully!', 'success');
                    passwordModal.remove();
                } else {
                    showAlert('User not found', 'error');
                }
            });
        }
    }
    
    // Function to show notification settings
    function showNotificationSettings() {
        showAlert('Notification settings feature is under development', 'info');
    }
    
    // Function to show privacy settings
    function showPrivacySettings() {
        showAlert('Privacy settings feature is under development', 'info');
    }
    
    // Function to show alert
    function showAlert(message, type) {
        // Remove any existing alerts
        const existingAlert = document.querySelector('.alert');
        if (existingAlert) {
            existingAlert.remove();
        }
        
        // Create alert element
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type}`;
        
        // Set icon based on alert type
        let icon = 'info-circle';
        if (type === 'success') icon = 'check-circle';
        if (type === 'error') icon = 'exclamation-circle';
        
        alertDiv.innerHTML = `
            <i class="fas fa-${icon}"></i>
            <span>${message}</span>
        `;
        
        // Add alert to page
        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.insertBefore(alertDiv, mainContent.firstChild);
        }
        
        // Remove alert after 5 seconds
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.remove();
            }
        }, 5000);
    }
    
    // Function to logout user
    function logoutUser() {
        // Clear session storage
        sessionStorage.removeItem('userSession');
        
        // Clear local storage if "Remember me" was not checked
        const userSession = JSON.parse(localStorage.getItem('userSession'));
        if (userSession) {
            // Check if session has expired (24 hours)
            const loginTime = new Date(userSession.loginTime);
            const now = new Date();
            const hoursDiff = (now - loginTime) / (1000 * 60 * 60);
            
            if (hoursDiff > 24) {
                localStorage.removeItem('userSession');
            }
        }
        
        // Redirect to login page
        window.location.href = 'index.html';
    }
});