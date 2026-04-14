// Load cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;
let container = document.getElementById("orderSummary");

cart.forEach(item=>{
    total += item.price * item.qty;

    container.innerHTML += `
        <p>${item.name} x ${item.qty} = ₹${item.price * item.qty}</p>
    `;
});

container.innerHTML += `<h3>Total: ₹${total}</h3>`;

// payment switch
document.getElementById("paymentMethod").addEventListener("change", function(){
    let val = this.value;

    document.getElementById("upiBox").style.display = val === "upi" ? "block" : "none";
    document.getElementById("cardBox").style.display = val === "card" ? "block" : "none";
});

// place order
function placeOrder(){
    if(cart.length === 0){
        alert("Cart is empty ❌");
        return;
    }

    localStorage.removeItem("cart");

    window.location.href = "success.html";
}