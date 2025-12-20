# ReadZone - E-Commerce Bookstore Platform

A full-featured e-commerce web application for an online bookstore built with PHP and MySQL. ReadZone provides a seamless shopping experience for book enthusiasts with a comprehensive admin panel for managing products, orders, and users.

![PHP](https://img.shields.io/badge/PHP-8.1+-777BB4?style=flat&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-5.7+-4479A1?style=flat&logo=mysql&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## 📸 Website Preview
![Website Screenshot](images/front.png)

## ✨ Features

### Customer Features
- 🔐 **User Authentication** - Secure registration and login system
- 🛍️ **Product Catalog** - Browse and view available books
- 🔍 **Search Functionality** - Search for books by name
- 🛒 **Shopping Cart** - Add products to cart with quantity selection
- 📦 **Order Management** - Place orders and track order history
- 💳 **Checkout Process** - Complete checkout with payment method selection
- 📞 **Contact Form** - Send messages to the store
- 👤 **User Profile** - View and manage account information

### Admin Features
- 📊 **Dashboard** - Overview of sales, orders, products, and users
- 📚 **Product Management** - Add, edit, and delete products
- 📋 **Order Management** - View and manage customer orders
- 👥 **User Management** - Manage user accounts and permissions
- 💬 **Message Management** - View and respond to customer inquiries
- 📈 **Analytics** - Track pending payments, completed payments, and order statistics

## 🛠️ Technology Stack

- **Backend**: PHP 8.1+
- **Database**: MySQL 5.7+ / MariaDB 10.4+
- **Frontend**: HTML5, CSS3, JavaScript
- **Icons**: Font Awesome 6.0
- **Server**: Apache/Nginx with PHP support

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- PHP 8.1 or higher
- MySQL 5.7+ or MariaDB 10.4+
- Apache/Nginx web server
- phpMyAdmin (optional, for database management)
- A modern web browser

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd projectC
   ```

2. **Set up your web server**
   - Copy the `projectC` folder to your web server directory:
     - **XAMPP**: `C:\xampp\htdocs\`
     - **WAMP**: `C:\wamp64\www\`
     - **MAMP**: `/Applications/MAMP/htdocs/`
     - **Linux**: `/var/www/html/`

3. **Start your web server**
   - Start Apache and MySQL services from your server control panel

## 💾 Database Setup

1. **Create the database**
   - Open phpMyAdmin (usually at `http://localhost/phpmyadmin`)
   - Create a new database named `shop_db`

2. **Import the database schema**
   - Select the `shop_db` database
   - Click on the "Import" tab
   - Choose the `shop_db.sql` file from the project directory
   - Click "Go" to import

   Alternatively, you can import via command line:
   ```bash
   mysql -u root -p shop_db < shop_db.sql
   ```

3. **Verify tables**
   The following tables should be created:
   - `users` - User accounts (customers and admins)
   - `products` - Product catalog
   - `cart` - Shopping cart items
   - `orders` - Customer orders
   - `message` - Contact form messages

## ⚙️ Configuration

1. **Update database configuration**
   
   Open `config.php` and update the database credentials:
   ```php
   $conn = mysqli_connect('localhost','root','','shop_db') or die('connection failed');
   ```
   
   Replace with your database credentials:
   - `localhost` - Database host (use `127.0.0.1` if localhost doesn't work)
   - `root` - Database username
   - `''` - Database password (empty for default XAMPP/WAMP setup)
   - `shop_db` - Database name

2. **Set file permissions**
   - Ensure the `uploaded_img` directory has write permissions for image uploads
   - On Linux/Mac: `chmod 755 uploaded_img`

## 📁 Project Structure

```
projectC/
│
├── css/
│   ├── style.css              # Main stylesheet
│   └── admin_style.css        # Admin panel stylesheet
│
├── js/
│   ├── script.js              # Main JavaScript file
│   └── admin_script.js        # Admin panel JavaScript
│
├── images/                    # Product images and assets
│
├── uploaded_img/              # Uploaded product images
│
├── about.php                  # About page
├── add_to_cart.php            # Add to cart functionality
├── admin_contacts.php         # Admin contact management
├── admin_header.php           # Admin header component
├── admin_orders.php           # Admin order management
├── admin_page.php             # Admin dashboard
├── admin_products.php         # Admin product management
├── admin_users.php            # Admin user management
├── cart.php                   # Shopping cart page
├── checkout.php               # Checkout page
├── config.php                 # Database configuration
├── contact.php                # Contact page
├── footer.php                 # Footer component
├── header.php                 # Header component
├── home.php                   # Homepage
├── login.php                  # Login page
├── logout.php                 # Logout functionality
├── orders.php                 # User orders page
├── register.php               # Registration page
├── search_page.php            # Search results page
├── shop.php                   # Shop page
└── shop_db.sql                # Database schema file
```

## 🎯 Usage

### For Customers

1. **Register an account**
   - Navigate to `http://localhost/projectC/register.php`
   - Fill in your details and create an account

2. **Login**
   - Go to `http://localhost/projectC/login.php`
   - Enter your credentials

3. **Browse products**
   - View featured products on the homepage
   - Visit the shop page to see all available books

4. **Add to cart**
   - Select quantity and click "Add to Cart"
   - View your cart and proceed to checkout

5. **Place an order**
   - Complete checkout with shipping details
   - Select payment method
   - Confirm your order

### Creating Admin Accounts

**Important**: Admin accounts can only be created directly in the database. The registration form only allows creating regular user accounts.

To create an admin account:

1. **Via phpMyAdmin:**
   - Open phpMyAdmin and select the `shop_db` database
   - Click on the `users` table
   - Click "Insert" tab
   - Fill in the form:
     - `name`: Admin's full name
     - `email`: Admin's email address
     - `password`: MD5 hash of the password (you can use an online MD5 generator or PHP's `md5()` function)
     - `user_type`: Set to `admin` (instead of `user`)
   - Click "Go" to insert

2. **Via SQL Query:**
   ```sql
   INSERT INTO `users` (name, email, password, user_type) 
   VALUES ('Admin Name', 'admin@example.com', MD5('your_password'), 'admin');
   ```

**Note**: Replace `'your_password'` with the actual password you want to use. The MD5 function will hash it automatically.

### For Administrators

1. **Access admin panel**
   - Login with an admin account (user_type = 'admin')
   - Navigate to `admin_page.php`

2. **Manage products**
   - Add new books with images and prices
   - Edit or delete existing products

3. **Manage orders**
   - View all customer orders
   - Update payment status
   - Track order details

4. **Manage users**
   - View all registered users
   - Manage user permissions

5. **View messages**
   - Check customer inquiries from the contact form

## 🔐 Admin Panel

The admin panel provides comprehensive management tools:

- **Dashboard**: Real-time statistics including:
  - Total pending payments
  - Completed payments
  - Total orders placed
  - Products count
  - User accounts
  - New messages

- **Product Management**: CRUD operations for products
- **Order Management**: View and update order statuses
- **User Management**: Manage customer and admin accounts
- **Contact Management**: View and respond to customer messages

## 🔒 Security Notes

⚠️ **Important Security Considerations:**

- **Admin Registration**: Admin accounts can only be created directly in the database, not through the registration form. This prevents unauthorized admin account creation.
- This is a development project. For production use, implement:
  - Password hashing (use `password_hash()` and `password_verify()` instead of MD5)
  - Prepared statements to prevent SQL injection
  - Input validation and sanitization
  - CSRF protection
  - Session security enhancements
  - HTTPS/SSL encryption
  - File upload validation

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

