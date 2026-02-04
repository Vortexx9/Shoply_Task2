# Shoply - Product Aggregator Website

A frontend-only e-commerce platform built as a learning project using HTML5, CSS3, and Vanilla JavaScript.

## 🎯 Project Overview

Shoply is a Myntra-like product aggregator website that demonstrates role-based access control, product management, and shopping cart functionality using only client-side technologies.

## 🔒 Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Data Storage**: Static JSON files + localStorage
- **Authentication**: Simulated client-side authentication
- **No Backend**: No Node.js, PHP, Firebase, or external APIs

## 👥 User Roles

### 1. User (Customer)
- **Login**: `user1` / `password123` or `user2` / `password123`
- **Capabilities**:
  - Browse product listings
  - Filter products by category, price range, and search terms
  - View detailed product information
  - Add products to shopping cart
  - Manage cart (update quantities, remove items)
  - Simulated checkout process

### 2. Merchant (Seller)
- **Login**: `merchant1` / `password123` or `merchant2` / `password123`
- **Capabilities**:
  - View personal dashboard with statistics
  - Add new products with details (name, category, price, image, description)
  - Edit existing products (only their own)
  - Delete products (only their own)
  - View product performance metrics

### 3. Admin
- **Login**: `admin1` / `password123`
- **Capabilities**:
  - View system-wide statistics
  - Manage all users and merchants (enable/disable accounts)
  - View and remove any product
  - Access comprehensive analytics dashboard
  - Monitor platform activity

## 🏗️ Project Structure

```
project-root/
├── index.html              # Landing page
├── login.html              # Authentication page
├── css/
│   ├── main.css           # Base styles and components
│   └── dashboard.css      # Dashboard-specific styles
├── js/
│   ├── auth.js           # Authentication management
│   ├── products.js       # Product and cart management
│   └── role-guard.js     # Role-based access control
├── data/
│   ├── users.json        # User credentials and profiles
│   └── products.json     # Product catalog
├── dashboards/
│   ├── user.html         # Customer dashboard
│   ├── merchant.html     # Seller dashboard
│   └── admin.html        # Admin dashboard
└── README.md
```

## 🔐 Authentication System

### Simulated Authentication
- Credentials stored in `data/users.json`
- Session management via localStorage
- Role-based redirects after login
- Automatic session validation on page load

### Demo Credentials
```
User:     user1     / password123
Merchant: merchant1 / password123
Admin:    admin1    / password123
```

## 🛒 Product Management

### Data Structure
Each product contains:
- **ID**: Unique identifier
- **Name**: Product title
- **Category**: Product classification
- **Price**: Decimal price value
- **Merchant ID**: Owner identification
- **Image**: URL or placeholder
- **Description**: Product details

### Storage Strategy
- Initial data loaded from `data/products.json`
- New/modified products stored in localStorage
- Persistent across browser sessions
- Fallback to JSON if localStorage unavailable

## 🛡️ Role-Based Access Control

### Implementation
- **Route Protection**: Automatic redirects for unauthorized access
- **UI Adaptation**: Dynamic interface based on user role
- **Action Filtering**: Role-specific functionality exposure
- **Data Isolation**: Users see only relevant information

### Security Notes
⚠️ **This is a learning project with simulated security:**
- Client-side authentication only
- No real data protection
- Credentials visible in source code
- Not suitable for production use

## 🎨 User Interface Features

### Responsive Design
- Mobile-first CSS approach
- Flexible grid layouts
- Adaptive navigation
- Touch-friendly interactions

### Interactive Elements
- Real-time product filtering
- Dynamic cart updates
- Modal dialogs for forms
- Smooth animations and transitions

### User Experience
- Minimal confirmation dialogs
- Silent background updates
- Visual feedback for actions
- Intuitive navigation flow

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional but recommended)

### Installation
1. **Clone or download** the project files
2. **Serve the files** using a local web server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (http-server)
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```
3. **Open browser** and navigate to `http://localhost:8000`

### Quick Start
1. Visit the landing page (`index.html`)
2. Click "Login" to access the authentication page
3. Use demo credentials to explore different roles
4. Navigate through role-specific dashboards

## 📊 Features by Role

### Customer Features
- **Product Browsing**: Grid view with images and details
- **Advanced Filtering**: Category, price range, text search
- **Shopping Cart**: Add, remove, update quantities
- **Checkout Simulation**: Order total calculation

### Merchant Features
- **Product Management**: CRUD operations for owned products
- **Dashboard Analytics**: Product count, revenue tracking
- **Inventory Control**: Real-time product status updates

### Admin Features
- **User Management**: Enable/disable user accounts
- **Content Moderation**: Remove inappropriate products
- **System Analytics**: Platform-wide statistics
- **Multi-tab Interface**: Organized admin functions

## 🔧 Technical Implementation

### JavaScript Modules
- **AuthManager**: Handles login, session, and role validation
- **ProductManager**: Manages product data and cart operations
- **RoleGuard**: Enforces access control and UI adaptation

### Data Flow
1. **Authentication**: Validate credentials → Store session → Redirect
2. **Product Loading**: Fetch JSON → Merge localStorage → Display
3. **Cart Management**: Update localStorage → Refresh UI → Persist
4. **Role Enforcement**: Check permissions → Show/hide elements → Block actions

### Browser Compatibility
- ES6+ JavaScript features
- CSS Grid and Flexbox
- localStorage API
- Fetch API for JSON loading

## 🎓 Learning Objectives

This project demonstrates:
- **Frontend Architecture**: Modular JavaScript organization
- **State Management**: Client-side data persistence
- **Role-Based Systems**: Access control implementation
- **Responsive Design**: Mobile-friendly interfaces
- **User Experience**: Intuitive interaction patterns

## ⚠️ Limitations

### By Design
- **No Real Security**: Authentication is simulated
- **No Data Persistence**: Server-side storage not implemented
- **No Payment Processing**: Checkout is demonstration only
- **No Real-time Updates**: Multi-user scenarios not supported

### Technical Constraints
- **Browser Storage Limits**: localStorage capacity restrictions
- **No Server Validation**: All validation is client-side
- **Static Product Images**: Placeholder images used
- **No Search Optimization**: Basic text matching only

## 🔮 Potential Enhancements

### Features
- Product reviews and ratings
- Advanced search with filters
- Order history tracking
- Merchant analytics dashboard
- Email notifications (simulated)

### Technical
- Progressive Web App (PWA) features
- Offline functionality
- Image upload simulation
- CSV import/export
- Advanced state management

## 📝 Development Notes

### Code Organization
- Separation of concerns across modules
- Event-driven architecture
- Consistent naming conventions
- Comprehensive error handling

### Best Practices
- Semantic HTML structure
- Accessible form controls
- Progressive enhancement
- Performance optimization

---

**Note**: This is a learning project designed to demonstrate frontend development concepts. It should not be used as a foundation for production applications without proper backend implementation and security measures.