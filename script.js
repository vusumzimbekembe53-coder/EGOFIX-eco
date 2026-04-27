// 1. Mobile Menu Toggle
const button = document.getElementById("menuBtn");
const navlinks = document.getElementById("navLinks");

if (button && navlinks) {
    button.addEventListener("click", () => {
        navlinks.classList.toggle("active");
    });
}

// 2. Contact Form Handling
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();
        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;

        if (name === "" || email === "") {
            alert("Please fill all fields");
            return;
        }
        alert("Message sent!");
    });
}

// 3. Cart Logic
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const addToCartButtons = document.querySelectorAll(".addToCart");

addToCartButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        // Use .dataset to get data attributes from HTML
        const name = btn.dataset.name;
        const price = Number(btn.dataset.price);

        if (name && price) {
            const product = { name, price };
            cart.push(product);
            localStorage.setItem("cart", JSON.stringify(cart));
            alert(`${name} added to cart!`);
            
            // Refresh the display if we are on the cart page
            renderCart();
        }
    });
});

// 4. Render Cart (For the cart page)
function renderCart() {
    const cartContainer = document.getElementById("cart");
    const totalElement = document.getElementById("total");

    // Only run this if the elements exist on the current page
    if (!cartContainer || !totalElement) return;

    cartContainer.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `<p>${item.name} - R${item.price}</p>`;
        cartContainer.appendChild(div);
        total += item.price;
    });

    totalElement.textContent = "Total: R" + total;
}

// Run on page load
renderCart();

function renderCart() {
    const cartContainer = document.getElementById("cart");
    const totalElement = document.getElementById("total");

    if (!cartContainer || !totalElement) return;

    cartContainer.innerHTML = "";
    let total = 0;

    // Use (item, index) so we know which specific one to delete
    cart.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "cart-item";
        
        div.innerHTML = `
            <div class="item-info">
                <p><strong>${item.name}</strong></p>
                <p>R${item.price}</p>
            </div>
            <button class="del-btn" onclick="removeItem(${index})">
                <i class="fa-solid fa-trash"></i>
            </button>
        `;
        
        cartContainer.appendChild(div);
        total += item.price;
    });

    totalElement.textContent = "Total: R" + total;
}

// 5. The Remove Function
// This needs to be outside renderCart so it can be called by the button
window.removeItem = function(index) {
    // 1. Remove the item from the array using splice
    cart.splice(index, 1);
    
    // 2. Save the new smaller list back to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));
    
    // 3. Re-run the render function to update the screen instantly
    renderCart();
};