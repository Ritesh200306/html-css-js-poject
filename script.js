
document.addEventListener("DOMContentLoaded", () => {

    const addToCartButtons = document.querySelectorAll(".dish-card button");
    const cartIcon = document.querySelector(".cart");

    // Sidebar elements
    const menuToggle = document.querySelector(".Menu-toggle");
    const sidebar = document.querySelector(".Sidebar");

    // Sidebar toggle functionality
    menuToggle.addEventListener("click", (event) => {
        event.stopPropagation();
        sidebar.classList.toggle("active");
    });

    // Close sidebar when clicking outside
    document.addEventListener("click", (event) => {
        if (
            !sidebar.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            sidebar.classList.remove("active");
        }
    });

    // Close sidebar when clicking a menu link
    sidebar.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            sidebar.classList.remove("active");
        });
    });

    // Close sidebar when resizing to desktop
    window.addEventListener("resize", () => {
        if (window.innerWidth > 640) {
            sidebar.classList.remove("active");
        }
    });


    let cart = [];

    // Create cart count badge
    const cartCount = document.createElement("span");
    cartCount.classList.add("cart-count");
    cartCount.textContent = "0";

    cartIcon.appendChild(cartCount);

    // Add items to cart
    addToCartButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const dishCard = button.closest(".dish-card");

            const name = dishCard.querySelector("h3").textContent;
            const category = dishCard.querySelector(".dish-details p").textContent;
            const priceText = dishCard.querySelector(".dish-bottom h4").textContent;
            const price = Number(priceText.replace(/[^\d.]/g, ""));

            const existingItem = cart.find(item => item.name === name);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({
                    name: name,
                    category: category,
                    price: price,
                    quantity: 1
                });
            }

            updateCartCount();

            button.textContent = "Added ✓";

            setTimeout(() => {
                button.textContent = "Add to Cart";
            }, 1000);

            console.log("Cart Items:", cart);

        });

    });

    // Update cart count
    function updateCartCount() {

        const totalQuantity = cart.reduce((total, item) => {
            return total + item.quantity;
        }, 0);

        cartCount.textContent = totalQuantity;

    }

    // Cart icon click
    cartIcon.addEventListener("click", (event) => {
        event.preventDefault();

        console.log("Your Cart:", cart);

        alert(
            "Total Items: " +
            cart.reduce((total, item) => total + item.quantity, 0) +
            "\nTotal Amount: ₹" +
            cart.reduce((total, item) => total + item.price * item.quantity, 0)
        );
    });

});

    // ==============================
    // SEARCH FUNCTIONALITY
    // ==============================

    // Select search elements
    
    const searchInput = document.querySelector(".search input");
    const searchButton = document.querySelector(".search-btn");

    const dishCards = document.querySelectorAll(".dish-card");
    const filterCards = document.querySelectorAll(".filter-card");

    let selectedCategory = "All";

    function filterDishes() {

        const searchValue = searchInput.value.toLowerCase().trim();

        dishCards.forEach((card) => {

            const dishName = card.querySelector("h3")
                .textContent.toLowerCase();

            const dishCategory = card.querySelector(".dish-details p")
                .textContent.toLowerCase();

            const matchesSearch =
                dishName.includes(searchValue) ||
                dishCategory.includes(searchValue);

            const matchesCategory =
                selectedCategory === "All" ||
                dishCategory === selectedCategory.toLowerCase();

            if (matchesSearch && matchesCategory) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    }

    // Search while typing
    searchInput.addEventListener("input", () => {
        filterDishes();
    });

    // Search button click
    searchButton.addEventListener("click", () => {
        filterDishes();
    });

    // Search when pressing Enter
    searchInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            filterDishes();
        }
    });


    // ==============================
    // MENU CATEGORY FUNCTIONALITY
    // ==============================

    filterCards.forEach((filterCard) => {

        filterCard.addEventListener("click", () => {

            selectedCategory = filterCard.querySelector("p")
                .textContent.trim();

            // Remove active class from all categories
            filterCards.forEach((card) => {
                card.classList.remove("active");
            });

            // Add active class to selected category
            filterCard.classList.add("active");

            // Filter dishes
            filterDishes();

        });

    });


    // ==============================
    // RECOMMENDATIONS ARROWS
    // ==============================

    const topOrders = document.querySelector(".top-orders");

    const backArrow = document.querySelector(".back");
    const nextArrow = document.querySelector(".next");

    nextArrow.addEventListener("click", () => {

        topOrders.scrollBy({
            left: 300,
            behavior: "smooth"
        });

    });

    backArrow.addEventListener("click", () => {

        topOrders.scrollBy({
            left: -300,
            behavior: "smooth"
        });

    });


    // ==============================
    // MENU CATEGORY ARROWS
    // ==============================

    const filterWrapper = document.querySelector(".filter-wrapper");

    const backMenus = document.querySelector(".back-menus");
    const nextMenus = document.querySelector(".next-menus");

    nextMenus.addEventListener("click", () => {

        filterWrapper.scrollBy({
            left: 200,
            behavior: "smooth"
        });

    });

    backMenus.addEventListener("click", () => {

        filterWrapper.scrollBy({
            left: -200,
            behavior: "smooth"
        });

    });
