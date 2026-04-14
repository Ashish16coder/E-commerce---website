const productList = document.getElementById("productList");

function displayProducts(data){
    productList.innerHTML = "";

    data.forEach(p=>{
        productList.innerHTML += `
        <div class="product-card">
            <img src="${p.image}">
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>

            <button onclick="viewDetails(${p.id})">View</button>
            <button onclick="addToCart(${p.id})">Cart 🛒</button>
            <button onclick="addToWishlist(${p.id})">❤️</button>
        </div>
        `;
    });
}

function viewDetails(id){
    let product = products.find(p => p.id === id);
    localStorage.setItem("selectedProduct", JSON.stringify(product));
    window.location.href = "product-details.html";
}

// 🛒 CART
function addToCart(id){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let product = products.find(p => p.id === id);

    let exist = cart.find(item => item.id === id);

    if(exist){
        exist.quantity++;
    } else {
        cart.push({...product, quantity:1});
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    showToast("Added to cart ✅");
}

// ❤️ WISHLIST
function addToWishlist(id){
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    let product = products.find(p => p.id === id);

    wishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    showToast("Added to wishlist ❤️");
}

// 🔥 TOAST
function showToast(msg){
    let toast = document.createElement("div");
    toast.className = "toast";
    toast.innerText = msg;

    document.body.appendChild(toast);

    setTimeout(()=>{
        toast.remove();
    },2000);
}

displayProducts(products);




function renderProducts(data){
    let container = document.getElementById("productList");
    container.innerHTML = "";

    data.forEach(p=>{
        container.innerHTML += `
        <div class="product-card">
            <img src="${p.image}">
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>

            <button onclick="addToCart(${p.id})">🛒 Cart</button>
            <button onclick="addToWishlist(${p.id})">❤️</button>
        </div>
        `;
    });
}

// 🔥 FILTER LOGIC
function filterProducts(){
    let search = document.getElementById("searchBox").value.toLowerCase();
    let category = document.getElementById("categoryFilter").value;

    let filtered = products.filter(p=>{
        let matchSearch = p.name.toLowerCase().includes(search);
        let matchCategory = category === "all" || p.category === category;

        return matchSearch && matchCategory;
    });

    renderProducts(filtered);
}

document.getElementById("searchBox").addEventListener("input", filterProducts);
document.getElementById("categoryFilter").addEventListener("change", filterProducts);

renderProducts(products);

function toggleDarkMode(){
    document.body.classList.toggle("dark");
}

function toggleMenu(){
    document.getElementById("navLinks").classList.toggle("active");
}
