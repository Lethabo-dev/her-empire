
import { auth, db } from "./firebase-config.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
    collection,
    doc,
    onSnapshot,
    updateDoc,
    deleteDoc,
    increment
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

// Select HTML elements
const cartContent = document.getElementById("cart-content");
const cartLoading = document.getElementById("cart-loading");
const cartItems = document.getElementById("cart-items");
const cartMessage = document.getElementById("cart-message");

const cartCount = document.getElementById("cart-count");
const cartSubtotal = document.getElementById("cart-subtotal");
const cartTotal = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

let currentUser = null;
let unsubscribeCart = null;

// Format prices in South African rands
function formatPrice(amount) {
    return `R${Number(amount).toFixed(2)}`;
}

// Protect cart page
onAuthStateChanged(auth, (user) => {

    if (unsubscribeCart) {
        unsubscribeCart();
        unsubscribeCart = null;
    }

    currentUser = user;

    if (!user) {
        cartContent.hidden = true;
        cartItems.innerHTML = "";
        window.location.replace("login.html");
        return;
    }

    cartLoading.hidden = true;
    cartContent.hidden = false;

    loadCart();
});

// Retrieve customer cart from Firestore
function loadCart() {

    const cartRef = collection(
        db,
        "users",
        currentUser.uid,
        "cart"
    );

    unsubscribeCart = onSnapshot(cartRef, (snapshot) => {

        const items = snapshot.docs.map((document) => ({
            ...document.data(),
            id: document.id
        }));

        displayCart(items);

    }, (error) => {

        console.error("Cart loading error:", error);
        cartMessage.textContent =
            "Unable to load your shopping bag.";

    });
}

// Display shopping cart
function displayCart(items) {

    cartItems.innerHTML = "";

    let total = 0;
    let totalQuantity = 0;

    // Empty cart
    if (items.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Your shopping bag is empty.</h3>
                <p>Discover your next statement piece.</p>
                <a href="shop.html" class="btn">
                    Explore Collection
                </a>
            </div>
        `;

    }

    items.forEach((item) => {

        const subtotal = item.price * item.quantity;

        total += subtotal;
        totalQuantity += item.quantity;

        const card = document.createElement("article");

        card.className = "cart-item";

        card.innerHTML = `
            <img alt="">

            <div class="cart-item-info">

                <h3></h3>

                <p class="cart-item-price"></p>

                <div class="quantity-controls">

                    <button class="quantity-btn decrease"
                        aria-label="Decrease quantity">
                        −
                    </button>

                    <span class="quantity-value"></span>

                    <button class="quantity-btn increase"
                        aria-label="Increase quantity">
                        +
                    </button>

                </div>

                <button class="remove-btn">
                    Remove
                </button>

                <p class="cart-item-subtotal"></p>

            </div>
        `;

        card.querySelector("img").src = item.imageURL;
        card.querySelector("img").alt = item.name;

        card.querySelector("h3").textContent = item.name;

        card.querySelector(".cart-item-price").textContent =
            formatPrice(item.price);

        card.querySelector(".quantity-value").textContent =
            item.quantity;

        card.querySelector(".cart-item-subtotal").textContent =
            `Subtotal: ${formatPrice(subtotal)}`;

        const increaseBtn = card.querySelector(".increase");
        const decreaseBtn = card.querySelector(".decrease");
        const removeBtn = card.querySelector(".remove-btn");

        decreaseBtn.disabled = item.quantity <= 1;

        increaseBtn.addEventListener("click", () => {
            updateQuantity(item.id, 1, card);
        });

        decreaseBtn.addEventListener("click", () => {
            updateQuantity(item.id, -1, card);
        });

        removeBtn.addEventListener("click", () => {
            removeItem(item.id, card);
        });

        cartItems.appendChild(card);

    });

    // Update order summary
    cartCount.textContent = totalQuantity;
    cartSubtotal.textContent = formatPrice(total);
    cartTotal.textContent = formatPrice(total);

    checkoutBtn.disabled = items.length === 0;
}

// Increase or decrease product quantity
async function updateQuantity(productId, change, card) {

    if (!currentUser) return;

    const buttons = card.querySelectorAll("button");
    buttons.forEach(button => button.disabled = true);

    try {

        const itemRef = doc(
            db,
            "users",
            currentUser.uid,
            "cart",
            productId
        );

        await updateDoc(itemRef, {
            quantity: increment(change)
        });

        cartMessage.textContent = "";

    } catch (error) {

        console.error("Quantity update error:", error);

        cartMessage.textContent =
            "Unable to update quantity. Please try again.";

        loadCartAgain();

    }
}

// Remove product from cart
async function removeItem(productId, card) {

    if (!currentUser) return;

    const buttons = card.querySelectorAll("button");
    buttons.forEach(button => button.disabled = true);

    try {

        const itemRef = doc(
            db,
            "users",
            currentUser.uid,
            "cart",
            productId
        );

        await deleteDoc(itemRef);

        cartMessage.textContent =
            "Product removed from your shopping bag.";

    } catch (error) {

        console.error("Remove product error:", error);

        cartMessage.textContent =
            "Unable to remove product. Please try again.";

        loadCartAgain();

    }
}

// Reload cart after an unsuccessful update
function loadCartAgain() {

    if (unsubscribeCart) {
        unsubscribeCart();
    }

    if (currentUser) {
        loadCart();
    }
}

// Demonstration checkout
checkoutBtn.addEventListener("click", () => {

    alert(
        "Thank you for shopping with HER EMPIRE! " +
        "This is a demonstration store. " +
        "No payment will be processed."
    );

});
