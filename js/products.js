// Product Management Module
class ProductManager {
    constructor() {
        this.products = [];
        this.cart = [];
        this.init();
    }

    async init() {
        await this.loadProducts();
        this.loadCart();
    }

    async loadProducts() {
        // First, check if we have products in localStorage (user modifications)
        const savedProducts = localStorage.getItem('products');
        if (savedProducts) {
            try {
                this.products = JSON.parse(savedProducts);
                console.log('Products loaded from localStorage:', this.products.length, 'products');
                return;
            } catch (error) {
                console.error('Error parsing localStorage products:', error);
                // Continue to load from JSON if localStorage is corrupted
            }
        }

        // If no localStorage data, load from JSON file
        try {
            // Try different paths depending on where we are
            let response;
            try {
                response = await fetch('../data/products.json');
                if (!response.ok) {
                    throw new Error('Failed to load from ../data/products.json');
                }
            } catch (error) {
                console.log('Failed to load from ../data/products.json, trying data/products.json');
                response = await fetch('data/products.json');
                if (!response.ok) {
                    throw new Error('Failed to load from data/products.json');
                }
            }

            const data = await response.json();
            this.products = data.products;
            console.log('Products loaded successfully:', this.products.length, 'products');
        } catch (error) {
            console.error('Error loading products:', error);
            // Fallback to hardcoded products for testing
            this.products = [
                {
                    "productid": "prod1",
                    "name": "Wireless Headphones",
                    "category": "Electronics",
                    "price": 99.99,
                    "merchantId": "merchant1",
                    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop&crop=center",
                    "description": "High-quality wireless headphones with noise cancellation"
                },
                {
                    "productid": "prod2",
                    "name": "Smartphone",
                    "category": "Electronics",
                    "price": 699.99,
                    "merchantId": "merchant1",
                    "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop&crop=center",
                    "description": "Latest smartphone with advanced features"
                }
            ];
            console.log('Using fallback products:', this.products.length, 'products');
        }
    }

    loadCart() {
        const cartData = localStorage.getItem('cart');
        if (cartData) {
            this.cart = JSON.parse(cartData);
        }
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
    }

    saveProducts() {
        // In a real app, this would save to backend
        // For this demo, we'll store in localStorage
        console.log('Saving products to localStorage:', this.products.length, 'products');
        localStorage.setItem('products', JSON.stringify(this.products));
        console.log('Products saved successfully');
    }

    getAllProducts() {
        return this.products;
    }

    getProductsByMerchant(merchantId) {
        return this.products.filter(product => product.merchantId === merchantId);
    }

    getProductById(productId) {
        console.log('Looking for product with ID:', productId);
        console.log('First product in array:', this.products[0]);
        const product = this.products.find(product => {
            console.log('Checking product:', product.productid, 'against:', productId);
            return product.productid === productId;
        });
        console.log('Found product:', product);
        return product;
    }

    addProduct(productData) {
        const newProduct = {
            productid: 'prod' + Date.now(),
            ...productData,
            merchantId: authManager.getCurrentUser().id
        };
        this.products.push(newProduct);
        this.saveProducts();
        return newProduct;
    }

    updateProduct(productId, productData) {
        console.log('updateProduct called with ID:', productId, 'data:', productData);
        const index = this.products.findIndex(p => p.productid === productId);
        console.log('Found product at index:', index);
        if (index !== -1) {
            this.products[index] = { ...this.products[index], ...productData };
            console.log('Updated product:', this.products[index]);
            this.saveProducts();
            return this.products[index];
        }
        console.log('Product not found for update');
        return null;
    }

    deleteProduct(productId) {
        const index = this.products.findIndex(p => p.productid === productId);
        if (index !== -1) {
            this.products.splice(index, 1);
            this.saveProducts();
            return true;
        }
        return false;
    }

    filterProducts(filters) {
        let filtered = [...this.products];

        if (filters.category && filters.category !== 'all') {
            filtered = filtered.filter(p => p.category === filters.category);
        }

        if (filters.minPrice) {
            filtered = filtered.filter(p => p.price >= parseFloat(filters.minPrice));
        }

        if (filters.maxPrice) {
            filtered = filtered.filter(p => p.price <= parseFloat(filters.maxPrice));
        }

        if (filters.search) {
            const searchTerm = filters.search.toLowerCase();
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(searchTerm) ||
                p.description.toLowerCase().includes(searchTerm)
            );
        }

        return filtered;
    }

    getCategories() {
        const categories = [...new Set(this.products.map(p => p.category))];
        return categories.sort();
    }

    // Cart Methods
    addToCart(productId, quantity = 1) {
        console.log('addToCart called with productId:', productId);
        const product = this.getProductById(productId);
        console.log('Product found:', product);

        if (!product) {
            console.log('Product not found, returning false');
            return false;
        }

        const existingItem = this.cart.find(item => item.productId === productId);
        console.log('Existing cart item:', existingItem);

        if (existingItem) {
            existingItem.quantity += quantity;
            console.log('Updated existing item quantity to:', existingItem.quantity);
        } else {
            this.cart.push({
                productId: productId,
                quantity: quantity,
                addedAt: new Date().toISOString()
            });
            console.log('Added new item to cart');
        }

        this.saveCart();
        console.log('Cart saved, current cart:', this.cart);
        return true;
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.productId !== productId);
        this.saveCart();
    }

    updateCartQuantity(productId, quantity) {
        const item = this.cart.find(item => item.productId === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeFromCart(productId);
            } else {
                item.quantity = quantity;
                this.saveCart();
            }
        }
    }

    getCart() {
        return this.cart.map(item => {
            const product = this.getProductById(item.productId);
            return {
                ...item,
                product: product,
                total: product ? product.price * item.quantity : 0
            };
        }).filter(item => item.product); // Remove items with deleted products
    }

    getCartTotal() {
        return this.getCart().reduce((total, item) => total + item.total, 0);
    }

    getCartItemCount() {
        return this.cart.reduce((count, item) => count + item.quantity, 0);
    }

    clearCart() {
        this.cart = [];
        this.saveCart();
    }
}

// Initialize product manager
const productManager = new ProductManager();