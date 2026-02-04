// Authentication Module
class AuthManager {
    constructor() {
        this.users = null;
        this.currentUser = null;
        this.init();
    }

    async init() {
        await this.loadUsers();
        this.checkExistingSession();
        this.setupLoginForm();
    }

    async loadUsers() {
        try {
            // Try different paths depending on where we are
            let response;
            try {
                response = await fetch('../data/users.json');
                if (!response.ok) {
                    throw new Error('Failed to load from ../data/users.json');
                }
            } catch (error) {
                console.log('Failed to load from ../data/users.json, trying data/users.json');
                response = await fetch('data/users.json');
                if (!response.ok) {
                    throw new Error('Failed to load from data/users.json');
                }
            }

            const data = await response.json();
            this.users = data.users;
            console.log('Users loaded successfully:', this.users.length, 'users');
        } catch (error) {
            console.error('Error loading users:', error);
            // Fallback to hardcoded users if JSON fails
            this.users = [
                { id: 'user1', username: 'user1', password: 'password123', role: 'user', name: 'John Customer', active: true },
                { id: 'merchant1', username: 'merchant1', password: 'password123', role: 'merchant', name: 'Tech Store', active: true },
                { id: 'admin1', username: 'admin1', password: 'password123', role: 'admin', name: 'System Admin', active: true }
            ];
            console.log('Using fallback users:', this.users.length, 'users');
        }
    }

    checkExistingSession() {
        const userData = localStorage.getItem('currentUser');
        if (userData) {
            this.currentUser = JSON.parse(userData);
            // If on login page and already logged in, redirect to dashboard
            if (window.location.pathname.includes('login.html')) {
                this.redirectToDashboard();
            }
        }
    }

    setupLoginForm() {
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }
    }

    async handleLogin(event) {
        event.preventDefault();

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const errorDiv = document.getElementById('loginError');

        // Clear previous errors
        errorDiv.style.display = 'none';

        // Validate credentials
        const user = this.users.find(u =>
            u.username === username &&
            u.password === password &&
            u.active
        );

        if (user) {
            // Store user session
            this.currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));

            // Redirect to appropriate dashboard
            this.redirectToDashboard();
        } else {
            // Show error
            errorDiv.textContent = 'Invalid credentials or account disabled';
            errorDiv.style.display = 'block';
        }
    }

    redirectToDashboard() {
        if (!this.currentUser) return;

        const dashboardUrls = {
            'user': 'dashboards/user.html',
            'merchant': 'dashboards/merchant.html',
            'admin': 'dashboards/admin.html'
        };

        const targetUrl = dashboardUrls[this.currentUser.role];
        if (targetUrl) {
            window.location.href = targetUrl;
        }
    }

    logout() {
        localStorage.removeItem('currentUser');
        this.currentUser = null;
        window.location.href = '../login.html';
    }

    getCurrentUser() {
        if (!this.currentUser) {
            const userData = localStorage.getItem('currentUser');
            if (userData) {
                this.currentUser = JSON.parse(userData);
            }
        }
        return this.currentUser;
    }

    requireAuth(requiredRole = null) {
        const user = this.getCurrentUser();

        if (!user) {
            window.location.href = '../login.html';
            return false;
        }

        if (requiredRole && user.role !== requiredRole) {
            // Redirect to appropriate dashboard
            this.redirectToDashboard();
            return false;
        }

        return true;
    }
}

// Initialize auth manager
const authManager = new AuthManager();

// Global logout function
function logout() {
    authManager.logout();
}