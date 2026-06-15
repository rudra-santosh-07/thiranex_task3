// ===========================
// SHOPVERSE JAVASCRIPT
// ===========================

let cartCount = 0;
let wishlistCount = 0;
let totalPrice = 0;

// ===========================
// CART
// ===========================

const cartButtons =
document.querySelectorAll(".cart-btn");

const cartCounter =
document.getElementById("cartCount");

const totalPriceElement =
document.getElementById("totalPrice");

const cartItems =
document.getElementById("cartItems");

cartButtons.forEach(button => {

    button.addEventListener("click", () => {

        const card =
        button.closest(".product-card");

        const name =
        card.querySelector("h3").innerText;

        const price =
        parseInt(
            card.querySelector(".price")
            .innerText
            .replace("₹","")
        );

        cartCount++;

        totalPrice += price;

        cartCounter.innerText =
        cartCount;

        totalPriceElement.innerText =
        totalPrice;

        const item =
        document.createElement("div");

        item.classList.add("cart-item");

        item.innerHTML = `
            <span>${name}</span>
            <strong>₹${price}</strong>
        `;

        cartItems.appendChild(item);

        showToast(
            `${name} added to cart`
        );
    });

});

// ===========================
// WISHLIST
// ===========================

const wishButtons =
document.querySelectorAll(".wish-btn");

const wishCounter =
document.getElementById("wishlistCount");

wishButtons.forEach(button => {

    button.addEventListener("click", () => {

        wishlistCount++;

        wishCounter.innerText =
        wishlistCount;

        showToast(
            "Added to Wishlist ❤️"
        );

    });

});

// ===========================
// CART DRAWER
// ===========================

const cartBtn =
document.getElementById("cartBtn");

const cartDrawer =
document.getElementById("cartDrawer");

cartBtn.addEventListener("click", () => {

    cartDrawer.classList.toggle("active");

});

// ===========================
// SEARCH
// ===========================

const searchInput =
document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {

    const value =
    searchInput.value.toLowerCase();

    const cards =
    document.querySelectorAll(
        ".product-card"
    );

    cards.forEach(card => {

        const title =
        card.querySelector("h3")
        .innerText
        .toLowerCase();

        if(title.includes(value)){
            card.style.display = "block";
        }
        else{
            card.style.display = "none";
        }

    });

});

// ===========================
// CATEGORY FILTER
// ===========================

const filterButtons =
document.querySelectorAll(".filter-btn");

filterButtons.forEach(btn => {

    btn.addEventListener("click", () => {

        document
        .querySelector(".active")
        ?.classList.remove("active");

        btn.classList.add("active");

        const category =
        btn.dataset.category;

        const products =
        document.querySelectorAll(
            ".product-card"
        );

        products.forEach(product => {

            if(
                category === "all" ||
                product.dataset.category === category
            ){
                product.style.display =
                "block";
            }
            else{
                product.style.display =
                "none";
            }

        });

    });

});

// ===========================
// DARK MODE
// ===========================

const themeBtn =
document.getElementById("themeToggle");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    showToast(
        "Theme Changed 🌙"
    );

});

// ===========================
// COUNTDOWN
// ===========================

let hours = 2;
let minutes = 0;
let seconds = 0;

const countdown =
document.getElementById("countdown");

setInterval(() => {

    if(seconds === 0){

        if(minutes === 0){

            if(hours === 0){
                return;
            }

            hours--;
            minutes = 59;
            seconds = 59;
        }
        else{
            minutes--;
            seconds = 59;
        }
    }
    else{
        seconds--;
    }

    countdown.innerText =

        String(hours).padStart(2,"0")
        + ":" +
        String(minutes).padStart(2,"0")
        + ":" +
        String(seconds).padStart(2,"0");

},1000);

// ===========================
// ORDER TRACKING
// ===========================

const trackBtn =
document.getElementById("trackBtn");

const trackingStatus =
document.getElementById("trackingStatus");

trackBtn.addEventListener("click", () => {

    const orderId =
    document.getElementById("orderId")
    .value;

    if(orderId === ""){

        trackingStatus.innerHTML =
        "Please Enter Order ID";

        return;
    }

    const statuses = [

        "📦 Order Placed",

        "⚙ Processing",

        "🚚 Shipped",

        "🏠 Out For Delivery",

        "✅ Delivered"

    ];

    const randomStatus =
    statuses[
        Math.floor(
            Math.random() *
            statuses.length
        )
    ];

    trackingStatus.innerHTML =
    randomStatus;

});

// ===========================
// CHECKOUT
// ===========================

const checkoutBtn =
document.querySelector(
    ".checkout-btn"
);

checkoutBtn.addEventListener("click", () => {

    if(cartCount === 0){

        showToast(
            "Cart is Empty!"
        );

        return;
    }

    showToast(
        "Order Placed Successfully 🎉"
    );

});

// ===========================
// HERO BUTTON
// ===========================

const heroBtn =
document.querySelector(".hero-btn");

heroBtn.addEventListener("click", () => {

    document
    .getElementById("products")
    .scrollIntoView({
        behavior:"smooth"
    });

});

// ===========================
// NEWSLETTER
// ===========================

const subscribeBtn =
document.querySelector(
".newsletter button"
);

subscribeBtn.addEventListener("click", () => {

    showToast(
        "Subscribed Successfully 🎉"
    );

});

// ===========================
// TOAST
// ===========================

function showToast(message){

    const toast =
    document.createElement("div");

    toast.innerText =
    message;

    toast.style.position =
    "fixed";

    toast.style.bottom =
    "20px";

    toast.style.right =
    "20px";

    toast.style.background =
    "#6366f1";

    toast.style.color =
    "white";

    toast.style.padding =
    "15px 20px";

    toast.style.borderRadius =
    "10px";

    toast.style.zIndex =
    "9999";

    toast.style.boxShadow =
    "0 10px 25px rgba(0,0,0,.2)";

    document.body
    .appendChild(toast);

    setTimeout(() => {

        toast.remove();

    },2500);

}

// ===========================
// WELCOME MESSAGE
// ===========================

window.onload = () => {

    showToast(
        "Welcome to ShopVerse 🛍️"
    );

};