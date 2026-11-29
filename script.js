
document.addEventListener("DOMContentLoaded", function () {

    // Food Menu
    const foods = [
        {
            id: 1,
            name: "Margherita Pizza",
            category: "Pizza",
            price: 249,
            description: "Classic cheese and fresh basil",
            image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600"
        },
        {
            id: 2,
            name: "Classic Burger",
            category: "Burger",
            price: 149,
            description: "Juicy patty with fresh vegetables",
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
        },
        {
            id: 3,
            name: "Alfredo Pasta",
            category: "Pasta",
            price: 199,
            description: "Creamy white sauce pasta",
            image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
        },
        {
            id: 4,
            name: "Cold Coffee",
            category: "Drinks",
            price: 99,
            description: "Chilled and refreshing coffee",
            image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
        },
        {
            id: 5,
            name: "French Fries",
            category: "Sides",
            price: 89,
            description: "Golden crispy salted fries",
            image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"
        },
        {
            id: 6,
            name: "Chocolate Cake",
            category: "Desserts",
            price: 129,
            description: "Rich chocolate cake",
            image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
        },
        {
            id: 7,
            name: "Pepperoni Pizza",
            category: "Pizza",
            price: 299,
            description: "Cheesy pizza with spicy toppings",
            image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
        },
        {
            id: 8,
            name: "Cheese Burger",
            category: "Burger",
            price: 179,
            description: "Double cheese and crispy lettuce",
            image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600"
        }
    ];

    let cart = [];
    let selectedCategory = "All";

    // HTML Elements
    const foodList = document.getElementById("food-list");
    const cartItems = document.getElementById("cart-items");
    const searchInput = document.getElementById("searchInput");

    if (!foodList || !cartItems || !searchInput) {
        console.error("Required HTML elements are missing!");
        return;
    }

    // Display Food
    function displayFoods() {

        const searchText = searchInput.value.toLowerCase();

        const filteredFoods = foods.filter(food => {

            const categoryMatch =
                selectedCategory === "All" ||
                food.category === selectedCategory;

            const searchMatch =
                food.name.toLowerCase().includes(searchText) ||
                food.category.toLowerCase().includes(searchText);

            return categoryMatch && searchMatch;
        });

        if (filteredFoods.length === 0) {
            foodList.innerHTML =
                "<p>No food items found!</p>";
            return;
        }

        foodList.innerHTML = filteredFoods.map(food => `
            <div class="food-card">

                <img src="${food.image}"
                     alt="${food.name}"
                     onerror="this.style.display='none'">

                <div class="food-info">

                    <h3>${food.name}</h3>

                    <p>${food.description}</p>

                    <div class="food-bottom">

                        <span class="price">₹${food.price}</span>

                        <button class="add-btn"
                            onclick="addToCart(${food.id})">
                            + Add
                        </button>

                    </div>

                </div>
            </div>
        `).join("");

    }

    // Add to Cart
    window.addToCart = function (id) {

        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            const food = foods.find(item => item.id === id);

            if (!food) return;

            cart.push({
                ...food,
                quantity: 1
            });
        }

        displayCart();
    };

    // Change Quantity
    window.changeQuantity = function (id, change) {

        const item = cart.find(item => item.id === id);

        if (!item) return;

        item.quantity += change;

        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== id);
        }

        displayCart();
    };

    // Remove Item
    window.removeItem = function (id) {

        cart = cart.filter(item => item.id !== id);

        displayCart();
    };

    // Clear Cart
    window.clearCart = function () {

        cart = [];

        displayCart();
    };

    // Display Cart
    function displayCart() {

        let subtotal = 0;
        let quantity = 0;

        cart.forEach(item => {
            subtotal += item.price * item.quantity;
            quantity += item.quantity;
        });

        const delivery = subtotal > 0 ? 49 : 0;
        const total = subtotal + delivery;

        document.getElementById("cart-count").innerText = quantity;

        document.getElementById("cart-message").innerText =
            cart.length === 0
                ? "Your cart is waiting for something delicious!"
                : quantity + " delicious item(s) in your cart";

        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">

                <div>
                    <h4>${item.name}</h4>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${item.id}, -1)">−</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>

                    <button class="remove-btn"
                        onclick="removeItem(${item.id})">✕</button>

                </div>

            </div>
        `).join("");

        document.getElementById("subtotal").innerText = "₹" + subtotal;
        document.getElementById("delivery").innerText = "₹" + delivery;
        document.getElementById("total").innerText = "₹" + total;

    }

    // Search
    searchInput.addEventListener("input", displayFoods);

    // Category Filter
    document.querySelectorAll(".category").forEach(button => {

        button.addEventListener("click", function () {

            document.querySelector(".category.active")
                ?.classList.remove("active");

            this.classList.add("active");

            selectedCategory = this.dataset.category;

            displayFoods();
        });

    });

    // Scroll to Cart
    window.scrollToCart = function () {
        document.getElementById("cart").scrollIntoView({
            behavior: "smooth"
        });
    };

    // Checkout
    window.openCheckout = function () {

        if (cart.length === 0) {
            alert("Please add food items first!");
            return;
        }

        document.getElementById("checkoutModal").style.display = "flex";
    };

    window.closeCheckout = function () {
        document.getElementById("checkoutModal").style.display = "none";
    };

    // Place Order
    document.getElementById("checkoutForm")
        .addEventListener("submit", function (event) {

            event.preventDefault();

            if (cart.length === 0) return;

            const name = document.getElementById("customerName").value;

            const total = cart.reduce(
                (sum, item) => sum + item.price * item.quantity, 0
            ) + 49;

            const orderId = "CC" + Date.now().toString().slice(-6);

            alert(
                "Order Placed Successfully!\n\n" +
                "Thank you " + name + "!\n" +
                "Order ID: " + orderId + "\n" +
                "Total: ₹" + total
            );

            cart = [];
            displayCart();
            closeCheckout();
            this.reset();
        });

    // Initial Display
    displayFoods();
    displayCart();

    console.log("CraveCart JavaScript loaded successfully!");

});
