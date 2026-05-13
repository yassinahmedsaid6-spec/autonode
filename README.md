# AutoNode 🚗

AutoNode is a modern car marketplace web application built with HTML, CSS, JavaScript, and PHP. It features a premium design with dynamic car listings, user authentication, and a messaging system.

## ✨ Features

- **Premium UI/UX**: Sleek, modern interface with smooth animations and responsive design.
- **Car Showcase**: Browse car listings with detailed information and high-quality images.
- **User Authentication**: Secure registration and login system.
- **Dynamic Listings**: Backend integration with MySQL to manage car data.
- **Messaging System**: Users can send inquiries directly from the car details.

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3 (Vanilla), JavaScript (ES6+)
- **Backend**: PHP 8+
- **Database**: MySQL
- **Environment**: XAMPP / Apache

## 🚀 Getting Started

### Prerequisites

- [XAMPP](https://www.apachefriends.org/index.html) or any local PHP server.
- Web Browser (Chrome, Firefox, Edge).

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/autonode.git
   ```
2. **Move to HTDOCS**: Place the project folder in your `C:\xampp\htdocs\` directory.
3. **Setup Database**:
   - Open phpMyAdmin (`http://localhost/phpmyadmin`).
   - Create a new database named `autonode_db`.
   - Run the SQL script found in `setup_database.php` or import the provided SQL file (if available).
4. **Configuration**:
   - Rename `config.php.example` to `config.php` (if applicable) and update your database credentials.
5. **Run the App**:
   - Start Apache and MySQL in XAMPP.
   - Open `http://localhost/autonode/index.html` in your browser.

## 📁 Project Structure

- `index.html`: Main marketplace page.
- `styles.css`: Modern styling and animations.
- `app1.js`: Frontend logic for car filtering and UI interactions.
- `config.php`: Database connection settings.
- `add_car.php`: Backend logic for adding new vehicles.
- `register.html` / `login.html`: User account management.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
