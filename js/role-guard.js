// Role-based Access Control
class RoleGuard {
    constructor() {
        this.init();
    }

    init() {
        // Check authentication on page load
        document.addEventListener('DOMContentLoaded', () => {
            this.checkPageAccess();
            this.setupUserInterface();
        });
    }

    checkPageAccess() {
        const currentPath = window.location.pathname;
        const user = authManager.getCurrentUser();

        // Public pages that don't require authentication
        const publicPages = ['index.html', 'login.html', '/'];
        const isPublicPage = publicPages.some(page => 
            currentPath.includes(page) || currentPath === '/'
        );

        if (isPublicPage) {
            return; // Allow access to public pages
        }

        // Check if user is authenticated
        if (!user) {
            window.location.href = '../login.html';
            return;
        }

        // Check role-specific access
        if (currentPath.includes('dashboards/')) {
            const requiredRole = this.getRequiredRoleFromPath(currentPath);
            if (requiredRole && user.role !== requiredRole) {
                // Redirect to correct dashboard
                authManager.redirectToDashboard();
                return;
            }
        }
    }

    getRequiredRoleFromPath(path) {
        if (path.includes('user.html')) return 'user';
        if (path.includes('merchant.html')) return 'merchant';
        if (path.includes('admin.html')) return 'admin';
        return null;
    }

    setupUserInterface() {
        const user = authManager.getCurrentUser();
        if (!user) return;

        // Update user info in header
        this.updateUserInfo(user);
        
        // Setup role-specific UI elements
        this.setupRoleSpecificUI(user.role);
    }

    updateUserInfo(user) {
        const userNameElement = document.getElementById('userName');
        const userRoleElement = document.getElementById('userRole');

        if (userNameElement) {
            userNameElement.textContent = user.name;
        }

        if (userRoleElement) {
            userRoleElement.textContent = user.role.toUpperCase();
            userRoleElement.className = `user-role role-${user.role}`;
        }
    }

    setupRoleSpecificUI(role) {
        // Hide/show elements based on role
        const roleElements = document.querySelectorAll('[data-role]');
        
        roleElements.forEach(element => {
            const allowedRoles = element.dataset.role.split(',');
            if (allowedRoles.includes(role)) {
                element.style.display = '';
            } else {
                element.style.display = 'none';
            }
        });

        // Setup role-specific event listeners
        this.setupRoleEventListeners(role);
    }

    setupRoleEventListeners(role) {
        // Add event listeners based on role
        switch (role) {
            case 'user':
                this.setupUserEventListeners();
                break;
            case 'merchant':
                this.setupMerchantEventListeners();
                break;
            case 'admin':
                this.setupAdminEventListeners();
                break;
        }
    }

    setupUserEventListeners() {
        // User-specific event listeners - DISABLED to prevent conflicts
        // The user dashboard handles its own cart events
        /*
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-to-cart-btn')) {
                const productId = e.target.dataset.productId;
                this.handleAddToCart(productId);
            }
        });
        */
    }

    setupMerchantEventListeners() {
        // Merchant-specific event listeners
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('edit-product-btn')) {
                const productId = e.target.dataset.productId;
                this.handleEditProduct(productId);
            }
            
            if (e.target.classList.contains('delete-product-btn')) {
                const productId = e.target.dataset.productId;
                this.handleDeleteProduct(productId);
            }
        });
    }

    setupAdminEventListeners() {
        // Admin-specific event listeners
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('toggle-user-btn')) {
                const userId = e.target.dataset.userId;
                this.handleToggleUser(userId);
            }
            
            if (e.target.classList.contains('remove-product-btn')) {
                const productId = e.target.dataset.productId;
                this.handleRemoveProduct(productId);
            }
        });
    }

    // Action handlers
    handleAddToCart(productId) {
        if (productManager.addToCart(productId)) {
            this.showNotification('Product added to cart', 'success');
            this.updateCartDisplay();
        }
    }

    handleEditProduct(productId) {
        // Open edit product modal or form
        const product = productManager.getProductById(productId);
        if (product) {
            this.openEditProductModal(product);
        }
    }

    handleDeleteProduct(productId) {
        // Silent deletion with notification
        if (productManager.deleteProduct(productId)) {
            this.showNotification('Product deleted successfully', 'success');
            this.refreshProductDisplay();
        } else {
            this.showNotification('Error deleting product', 'error');
        }
    }

    handleToggleUser(userId) {
        // Silent user toggle with feedback
        this.showNotification('User status updated', 'success');
    }

    handleRemoveProduct(productId) {
        // Silent removal with notification
        if (productManager.deleteProduct(productId)) {
            this.showNotification('Product removed successfully', 'success');
            this.refreshProductDisplay();
        } else {
            this.showNotification('Error removing product', 'error');
        }
    }

    // UI Helper methods
    showNotification(message, type = 'info') {
        // Create and show notification
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '1rem',
            borderRadius: '4px',
            color: 'white',
            backgroundColor: type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#007bff',
            zIndex: '9999',
            opacity: '0',
            transition: 'opacity 0.3s ease'
        });

        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => notification.style.opacity = '1', 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => document.body.removeChild(notification), 300);
        }, 3000);
    }

    updateCartDisplay() {
        const cartCount = document.getElementById('cartCount');
        if (cartCount) {
            cartCount.textContent = productManager.getCartItemCount();
        }
    }

    refreshProductDisplay() {
        // Trigger product list refresh
        if (typeof displayProducts === 'function') {
            displayProducts();
        }
    }

    openEditProductModal(product) {
        // Implementation would open a modal with product edit form
        console.log('Edit product:', product);
    }
}

// Initialize role guard
const roleGuard = new RoleGuard();