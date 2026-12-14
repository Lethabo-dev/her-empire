
import { auth, db } from "./firebase-config.js";

import {
    collection,
    getDocs,
    doc,
    setDoc,
    increment
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

// Select HTML elements
const productGrid = document.getElementById("product-grid");
const shopMessage = document.getElementById("shop-message");
const filterButtons = document.querySelectorAll(".filter-btn");

let products = [];
let currentUser = null;
let authReady = false;

// Check whether the customer is logged in
onAuthStateChanged(auth, (user) => {
    currentUser = user;
    authReady = true;
});

// Retrieve products from Firestore
async function loadProducts() {
    try {
        const snapshot = await getDocs(collection(db, "products"));

        products = snapshot.docs.map((document) => ({
            ...document.data(),
            id: document.id
        }));
        

        // Check category selected from homepage
        const params = new URLSearchParams(window.location.search);
        const category = params.get("category") || "All";

        filterProducts(category);

    } catch (error) {
        console.error("Error loading products:", error);
        productGrid.textContent = "Unable to load products. Please try again.";
    }
}

// Display products
function displayProducts(productList) {
    productGrid.innerHTML = "";

    if (productList.length === 0) {
        productGrid.textContent = "No products found in this category.";
        return;
    }

    productList.forEach((product) => {
        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <img alt="">
            <div class="product-info">
                <p class="product-category"></p>
                <h3></h3>
                <p class="product-description"></p>
                <p class="product-price"></p>
                <button class="add-to-cart">Add to Cart</button>
            </div>
        `;

        card.querySelector("img").src = product.imageURL;
        card.querySelector("img").alt = product.name;

        card.querySelector(".product-category").textContent =
            product.category;

        card.querySelector("h3").textContent =
            product.name;

        card.querySelector(".product-description").textContent =
            product.description;

        card.querySelector(".product-price").textContent =
            `R${Number(product.price).toFixed(2)}`;

        const button = card.querySelector(".add-to-cart");

        button.addEventListener("click", () => {
            addToCart(product, button);
        });

        productGrid.appendChild(card);
    });
}

// Filter products by category
function filterProducts(category) {
    filterButtons.forEach((button) => {
        button.classList.toggle(
            "active",
            button.dataset.category === category
        );
    });

    if (category === "All") {
        displayProducts(products);
    } else {
        const filteredProducts = products.filter(
            (product) => product.category === category
        );

        displayProducts(filteredProducts);
    }
}

// Category button events
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterProducts(button.dataset.category);
    });
});

// Add product to shopping cart
async function addToCart(product, button) {

    if (!authReady) {
        shopMessage.textContent = "Please wait a moment.";
        return;
    }

    if (!currentUser) {
        alert("Please log in before adding products to your cart.");
        window.location.href = "login.html";
        return;
    }

    button.disabled = true;

    try {
        const cartRef = doc(
            db,
            "users",
            currentUser.uid,
            "cart",
            product.id
        );

        await setDoc(cartRef, {
            productId: product.id,
            name: product.name,
            price: product.price,
            imageURL: product.imageURL,
            quantity: increment(1)
        }, { merge: true });

        shopMessage.textContent =
            `${product.name} added to your cart!`;

        button.textContent = "Added to Cart ✓";

        setTimeout(() => {
            button.textContent = "Add to Cart";
            button.disabled = false;
        }, 1500);

    } catch (error) {
        console.error("Cart error:", error);
        shopMessage.textContent = "Unable to add product to cart.";
        button.disabled = false;
    }
}

// Load products when the page opens
loadProducts();
