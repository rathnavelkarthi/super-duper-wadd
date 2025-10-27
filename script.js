// Login Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const email = this.querySelector('input[type="email"]').value;
            const password = this.querySelector('input[type="password"]').value;
            
            // Simple validation
            if (!email || !password) {
                alert('Please fill in all fields');
                return;
            }
            
            // Simulate login process
            const loginBtn = this.querySelector('.login-btn');
            const originalText = loginBtn.textContent;
            
            loginBtn.textContent = 'Logging in...';
            loginBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // For demo purposes, accept any email/password
                if (email && password) {
                    // Store login state
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('userEmail', email);
                    
                    // Redirect to dashboard
                    window.location.href = 'dashboard.html';
                } else {
                    alert('Invalid credentials');
                    loginBtn.textContent = originalText;
                    loginBtn.disabled = false;
                }
            }, 1500);
        });
    }
    
    // Check if user is already logged in
    if (window.location.pathname.includes('dashboard.html')) {
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        if (!isLoggedIn) {
            window.location.href = 'index.html';
        }
    }
    
    // Logout functionality
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('userEmail');
            window.location.href = 'index.html';
        });
    }
});

// Dashboard Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile sidebar toggle
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });
    
    // Task management
    const addTaskBtn = document.querySelector('.add-task-btn');
    const tasksList = document.querySelector('.tasks-list');
    
    if (addTaskBtn && tasksList) {
        addTaskBtn.addEventListener('click', function() {
            const taskText = prompt('Enter new task:');
            if (taskText && taskText.trim()) {
                const taskItem = document.createElement('div');
                taskItem.className = 'task-item';
                taskItem.innerHTML = `
                    <div class="task-content">
                        <span class="task-text">${taskText.trim()}</span>
                        <span class="task-time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                    </div>
                `;
                tasksList.appendChild(taskItem);
                
                // Update pending count
                const pendingBadge = document.querySelector('.pending-badge');
                if (pendingBadge) {
                    const currentCount = parseInt(pendingBadge.textContent.match(/\d+/)[0]);
                    pendingBadge.textContent = `Pending ${currentCount + 1}`;
                }
            }
        });
    }
    
    // Task completion
    if (tasksList) {
        tasksList.addEventListener('click', function(e) {
            const taskItem = e.target.closest('.task-item');
            if (taskItem) {
                taskItem.style.opacity = '0.5';
                taskItem.style.textDecoration = 'line-through';
                
                // Update pending count
                const pendingBadge = document.querySelector('.pending-badge');
                if (pendingBadge) {
                    const currentCount = parseInt(pendingBadge.textContent.match(/\d+/)[0]);
                    if (currentCount > 0) {
                        pendingBadge.textContent = `Pending ${currentCount - 1}`;
                    }
                }
            }
        });
    }
    
    // Search functionality
    const searchInputs = document.querySelectorAll('input[type="text"]');
    searchInputs.forEach(input => {
        input.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const table = this.closest('.lab-results-section')?.querySelector('table');
            
            if (table) {
                const rows = table.querySelectorAll('tbody tr');
                rows.forEach(row => {
                    const text = row.textContent.toLowerCase();
                    row.style.display = text.includes(searchTerm) ? '' : 'none';
                });
            }
        });
    });
    
    // Filter functionality
    const filterSelects = document.querySelectorAll('.filter-select');
    filterSelects.forEach(select => {
        select.addEventListener('change', function() {
            const filterValue = this.value.toLowerCase();
            const table = this.closest('.lab-results-section')?.querySelector('table');
            
            if (table) {
                const rows = table.querySelectorAll('tbody tr');
                rows.forEach(row => {
                    const statusCell = row.querySelector('.status-badge');
                    if (statusCell) {
                        const status = statusCell.textContent.toLowerCase();
                        if (filterValue === 'all status' || status.includes(filterValue)) {
                            row.style.display = '';
                        } else {
                            row.style.display = 'none';
                        }
                    }
                });
            }
        });
    });
    
    // Appointment card interactions
    const appointmentCards = document.querySelectorAll('.appointment-card');
    appointmentCards.forEach(card => {
        card.addEventListener('click', function() {
            const patientName = this.querySelector('.patient-details h4').textContent;
            const appointmentType = this.querySelector('.patient-details p').textContent;
            const time = this.querySelector('.appointment-time').textContent;
            
            alert(`Appointment Details:\nPatient: ${patientName}\nType: ${appointmentType}\nTime: ${time}`);
        });
    });
    
    // Dark mode toggle
    const darkModeBtn = document.querySelector('.icon-btn .fa-moon');
    if (darkModeBtn) {
        darkModeBtn.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            localStorage.setItem('darkMode', isDark);
            
            // Update icon
            this.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
        });
        
        // Load saved dark mode preference
        const savedDarkMode = localStorage.getItem('darkMode') === 'true';
        if (savedDarkMode) {
            document.body.classList.add('dark-mode');
            darkModeBtn.className = 'fas fa-sun';
        }
    }
    
    // Notification simulation
    const notificationBtn = document.querySelector('.fa-bell');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', function() {
            const notifications = [
                'New lab result available for Maria Rodriguez',
                'Appointment reminder: John Smith at 2:00 PM',
                'Critical alert: Patient requires immediate attention'
            ];
            
            const randomNotification = notifications[Math.floor(Math.random() * notifications.length)];
            alert(`Notification: ${randomNotification}`);
        });
    }
    
    // Real-time updates simulation
    setInterval(() => {
        // Update time displays
        const timeElements = document.querySelectorAll('.task-time');
        timeElements.forEach(element => {
            if (element.textContent.includes('AM') || element.textContent.includes('PM')) {
                // Only update if it's a time format
                const now = new Date();
                const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
                if (Math.random() < 0.1) { // 10% chance to update
                    element.textContent = timeString;
                }
            }
        });
        
        // Update metrics with small random changes
        const metricValues = document.querySelectorAll('.metric-value');
        metricValues.forEach(element => {
            if (Math.random() < 0.05) { // 5% chance to update
                const currentValue = parseInt(element.textContent);
                const change = Math.floor(Math.random() * 3) - 1; // -1, 0, or 1
                const newValue = Math.max(0, currentValue + change);
                element.textContent = newValue;
            }
        });
    }, 30000); // Update every 30 seconds
});

// Utility functions
function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(date);
}

function formatTime(date) {
    return new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    }).format(date);
}

// Export functions for potential use in other scripts
window.MediCareApp = {
    formatDate,
    formatTime,
    showNotification: function(message) {
        alert(`Notification: ${message}`);
    },
    updateMetric: function(selector, value) {
        const element = document.querySelector(selector);
        if (element) {
            element.textContent = value;
        }
    }
};
