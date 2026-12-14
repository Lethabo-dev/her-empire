
# HER EMPIRE | Wear Your Ambition

### By Urban Threads

HER EMPIRE is a modern, responsive e-commerce website designed for women who embrace confidence, individuality and ambition.

The platform combines premium streetwear aesthetics with functional e-commerce features powered by Firebase.

## Project Overview

This project was developed as part of my Full-Stack Web Development studies to demonstrate front-end development, database integration, user authentication and shopping cart management.

## Features

- Responsive and modern user interface
- Dynamic product catalogue using Firebase Firestore
- Product category filtering
- Customer registration and login
- Secure Firebase Authentication
- Customer profile storage
- Logged-in customer email display
- Logout functionality
- Personal shopping cart
- Product quantity management
- Remove products from cart
- Automatic subtotal and total calculations
- Persistent shopping cart data
- Protected cart access
- Demonstration checkout

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Firebase Authentication
- Cloud Firestore
- Git and GitHub
- Netlify (Hosting and deployment)
- Visual Studio Code

## Product Categories

- Hoodies
- T-shirts
- Sneakers
- Accessories

All product prices are displayed in South African Rand (ZAR).

## Brand Identity

HER EMPIRE represents confidence, empowerment and individuality.

Slogan: Wear Your Ambition.

Brand colours:

- Black: #111111
- Ivory: #F5EFE5
- Gold: #C5AB80
- Mocha: #795548

## Project Structure

    her-empire/
    ├── index.html
    ├── shop.html
    ├── login.html
    ├── cart.html
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── firebase-config.js
    │   ├── auth.js
    │   ├── shop.js
    │   ├── cart.js
    │   └── main.js
    ├── images/
    └── README.md

## Database Structure

Firebase Firestore stores product information,
customer profiles and individual shopping carts.

    products/
        productId/

    users/
        userId/
            cart/
                productId/

## Security

Firebase Authentication manages customer credentials.

Firestore security rules restrict customer profile
and shopping cart access to the authenticated owner.

## Running the Project Locally

1. Clone the GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Open index.html using Live Server.
5. Register an account and explore the store.

An internet connection is required for Firebase services.

## Live Website

## Live Website

HER EMPIRE is officially deployed on Netlify.

Live Store: https://astounding-clafoutis-cf7269.netlify.app

GitHub Repository: https://github.com/Lethabo-dev/her-empire

## Future Improvements

- Online payment integration
- Order tracking
- Product search
- Wishlist functionality
- Customer order history
- Inventory management dashboard
- Administrative portal

## Developer

Lethabo Magopa

GitHub: https://github.com/Lethabo-dev

## Disclaimer

HER EMPIRE is an educational demonstration project.
No real payments or commercial transactions are processed.

---

© 2026 HER EMPIRE | By Urban Threads

Wear Your Ambition.
