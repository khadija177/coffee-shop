let products = [
    {name:"Espresso", price:350},
    {name:"Cappuccino", price:450},
    {name:"Latte", price:500},
    {name:"Americano", price:300},
    {name:"Mocha", price:550},
    {name:"Cold Coffee", price:400},
    {name:"Black Coffee", price:250},
    {name:"Irish Coffee", price:600},
    {name:"Flat White", price:520}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* LOAD PRODUCTS */
$(document).ready(function(){

    renderProducts();
    updateCartCount();

    $("#search").on("keyup", function(){
        renderProducts($(this).val());
    });

});

/* SHOW PRODUCTS */
function renderProducts(filter=""){

    $("#product-list").html("");

    products
    .filter(p => p.name.toLowerCase().includes(filter.toLowerCase()))
    .forEach((p, i) => {

        $("#product-list").append(`
            <div class="col-md-4">
                <div class="card p-2">
                    <img src="https://source.unsplash.com/400x300/?coffee,${p.name}">
                    <div class="card-body text-center">
                        <h5>${p.name}</h5>
                        <p>Rs ${p.price}</p>
                        <button class="btn btn-add" onclick="addToCart(${i})">Add</button>
                    </div>
                </div>
            </div>
        `);

    });

}

/* ADD TO CART */
function addToCart(index){

    let item = products[index];

    let found = cart.find(c => c.name === item.name);

    if(found){
        found.qty++;
    } else {
        cart.push({...item, qty:1});
    }

    saveCart();
}

/* SAVE CART */
function saveCart(){
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

/* CART COUNT */
function updateCartCount(){
    let count = cart.reduce((a,b)=>a+b.qty,0);
    $("#cart-count").text(count);
}
if(window.location.pathname.includes("checkout.html")){
    loadCart();
}

function loadCart(){

    let total = 0;

    $("#cart-table").html("");

    cart.forEach((item, index)=>{

        let itemTotal = item.price * item.qty;
        total += itemTotal;

        $("#cart-table").append(`
            <tr>
                <td>${item.name}</td>
                <td>
                    <button onclick="changeQty(${index},-1)">-</button>
                    ${item.qty}
                    <button onclick="changeQty(${index},1)">+</button>
                </td>
                <td>Rs ${itemTotal}</td>
                <td><button onclick="removeItem(${index})">X</button></td>
            </tr>
        `);

    });

    $("#total").text(total);
}

function changeQty(i,val){
    cart[i].qty += val;
    if(cart[i].qty <= 0) cart.splice(i,1);
    saveCart();
    loadCart();
}

function removeItem(i){
    cart.splice(i,1);
    saveCart();
    loadCart();
}