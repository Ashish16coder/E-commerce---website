let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItemsDiv = document.getElementById("cartItems");
const totalDiv = document.getElementById("total");

function renderCart() {
    cartItemsDiv.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = "<p>Your cart is empty 😢</p>";
        totalDiv.innerText = 0;
        return;
    }

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        let div = document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML = `
            <span>${item.name} (₹${item.price})</span>
            <div>
                <button onclick="changeQty(${index}, -1)">➖</button>
                ${item.quantity}
                <button onclick="changeQty(${index}, 1)">➕</button>
                <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
            </div>
        `;

        cartItemsDiv.appendChild(div);
    });

    totalDiv.innerText = total;
}

function changeQty(index, change) {
    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function updateCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

function checkout() {
    alert("Order placed successfully 🎉");
    localStorage.removeItem("cart");
    renderCart();
}

function toggleCart(){
    document.getElementById("cartSidebar").classList.toggle("active");
}


function addToCart(id){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let product = products.find(p=>p.id===id);

    let item = cart.find(p=>p.id===id);

    if(item){
        item.qty++;
    } else {
        cart.push({...product, qty:1});
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    showToast("Added to cart 🛒");
}
renderCart();

