
// Para hidden sa menu button
let isClicked = false;
document.querySelector(".js-menu-nav-btn")
    .addEventListener('click', ()=>{
        const nav_bar = document.querySelector(".nav-links");

        if (!isClicked)
        {
            nav_bar.classList.add("show-navbar");
            isClicked = true;
        } else {
            nav_bar.classList.remove("show-navbar");
            isClicked = false;
        }
    });

// nag hawid sa lima ka random message
const random_message = ["Start your morning right with our freshly baked bread.",
                        "Complete your day with the warmth of our oven-fresh goodness.",
                        "A bite of happiness — baked fresh just for you.",
                        "Fuel your moments with the comfort of soft, golden bread.",
                        "Because every day deserves the taste of something freshly baked."
                        ];

// variables para sa random message tracking
let current_message_id = null;
let previous_message_id = null;

// function para sa pag generate sa random message
function generateRandomMessageId()
{
    let message_id = previous_message_id;
    if (previous_message_id === null)
    {
        message_id = 0;
    }
    else if (previous_message_id < random_message.length)
    {
        message_id++;
    }
    else
    {
        message_id = (previous_message_id === random_message.length ? 0 : previous_message_id-1);
    }

    return message_id;
}

let isRunning = false;
let intervalId;

// function para sa pag display sa message
function displayRandomMessage()
{
    let counter = 0;
    if (!isRunning)
    {
        intervalId = setInterval(() => {
            
            current_message_id = previous_message_id === null ? generateRandomMessageId() : (counter === 2 ? generateRandomMessageId() : previous_message_id);
            counter === 2 && (counter = 0);
            const display_msg_area = document.querySelector(".display-txt-area");
            let msg = random_message[current_message_id === 5 ? 0 : current_message_id];
            previous_message_id = current_message_id === 5 ? null : current_message_id;
            
            if (display_msg_area.classList.contains("show-right"))
            {
                display_msg_area.classList.remove("show-right");
                display_msg_area.classList.add("hidden-right");
            }
            else if (display_msg_area.classList.contains("hidden-right"))
            {
                display_msg_area.classList.remove("hidden-right");
                display_msg_area.classList.add("show-right");
            }
            display_msg_area.innerText = msg;
            counter++;
            console.log("is running "+current_message_id);
        }, 3000);
        isRunning = true;
    }
    else
    {
        clearInterval(intervalId);
        isRunning = false;
    }

    
}

displayRandomMessage();

// array na maghawid sa mga products gikan sa database
let products_array = [];
const url = new URL(window.location.href);
const isSearchExistInParams = (url.toString().includes('search'))

fetch("./database/get-products.php")
    .then(response => response.json())
    .then(data => {
        // i add tanan products sa array
        products_array.push(...data);

        // para sa paggama og html
        if (isSearchExistInParams)
        {
            const filteredProducts = searchResultArray();
            generateProducts(filteredProducts);
            productListener();
        } else {
            generateProducts(products_array);
            productListener();
        }

    })
    .catch(error => console.error("Error loading products: ", error));



function generateProducts(array)
{
    const target_container = document.querySelector(".products-area");
    
    console.log("Target container:", target_container);
    const all_products = document.querySelectorAll(".product");

    let html = "";
    array.forEach(product=>{
        html += `
                <div class="product">
                    <div class="img-container">
                        <img src="${product.image_path}" alt="product-image">
                    </div>
                    <div class="product-description" data-price="${product.price}" data-name="${product.name}" data-image="${product.image_path}">
                        <p>${product.name}</p>
                        <span>₱${product.price}/per piece</span>
                    </div>
                </div>
        `;
    });

    target_container.innerHTML = html;

    // all_products.forEach(product=>{
    //         product.addEventListener('click', ()=>{
    //             const price = product.querySelector(".product-description");
    //             console.log(price.dataset.price);
    //         });
    //     });
}

if(isSearchExistInParams){
    products_array = searchResultArray();
}

document.querySelector(".js-search-btn")
    .addEventListener('click', ()=>{
        const searchItem = document.querySelector('.js-search-input').value;

        if (searchItem !== '' && searchItem !== 'Search')
        {
            window.location.href = `shop.php?search=${searchItem}`;
        }
        
    });

document.querySelector(".js-search-input")
    .addEventListener('keydown', (event) => {
        if(event.key === 'Enter'){
            const searchItem = document.querySelector('.js-search-input').value;

            if(searchItem !== '' && searchItem !== 'Search')
            {
                window.location.href = `shop.php?search=${searchItem}`;
            }
        }
    });

document.querySelector(".js-all-btn")
    .addEventListener('click', ()=>{
        window.location.href = `shop.php`;
    });

function searchResultArray()
{
    const url = new URL(window.location.href);
    const searchProduct = url.searchParams.get('search');

    const arrayOfFilteredProducts = products_array.filter((product)=>{
    
        const product_name = product.name.toLowerCase();
        if(product_name.includes(searchProduct.toLowerCase()))
        {
            return true;
        }
    });

    return arrayOfFilteredProducts;
}


// ---- Para sa Modal ---- //

let product_counter = 0;
let product_tracker = [];

function productListener()
{
    const arr = document.querySelectorAll(".product");

    arr.forEach(product=>{
        product.addEventListener('click',()=>{
            const target = product.querySelector(".product-description");
            const name_of_product = target.dataset.name;
            const price_of_product = target.dataset.price;
            const image_path = target.dataset.image;

            openModal(name_of_product, price_of_product, image_path);
        })
    });
}


function openModal(name, price, image)
{
    disableAll(); // disable ang mga products pag open sa modal
    let selected_product = {
                            s_name : name,
                            s_price : price,
                            s_qty : 0,
                            s_total: 0
                        };

    const modal = document.querySelector(".modal");
    const p_img   = modal.querySelector("img");
    const p_name  = modal.querySelector(".product-name");
    const p_price = modal.querySelector(".product-price");
    const p_qty   = modal.querySelector(".product-qty");
    const p_total = modal.querySelector(".product-total");

    modal.classList.add("show");
    let def_qty = 1; // default value kay 1 alangag 0 rag bomboang

    p_img.src = image;
    p_price.innerText = `Price: ₱${price}`;
    p_name.innerText = `Name: ${name}`;
    p_qty.innerText =  `Quantity: ${def_qty}`;

    let number = parseFloat(price) * 100;

    p_total.innerText = `Total: ₱${(number*def_qty)/100}`;

    const addBtn = resetButtonEvent(".js-add-btn");
    const cancelBtn = resetButtonEvent(".js-cancel-btn");
    const incrementBtn = resetButtonEvent("#increment");
    const decrementBtn = resetButtonEvent("#decrement");
    

    // document.querySelector("#increment")
        incrementBtn.addEventListener('click',()=>{
            def_qty != 0 ? def_qty++ : def_qty = 1;
            p_qty.innerText =  `Quantity: ${def_qty}`;
            p_total.innerText = `Total: ₱${(number*def_qty)/100}`;
        });
    // document.querySelector("#decrement")
        decrementBtn.addEventListener('click',()=>{
            def_qty == 1 ? def_qty = 1 : def_qty--;
            p_qty.innerText =  `Quantity: ${def_qty}`;
            p_total.innerText = `Total: ₱${(number*def_qty)/100}`;
        });
    // document.querySelector(".js-add-btn")
        addBtn.addEventListener('click', ()=>{
            selected_product.s_qty = def_qty;
            selected_product.s_total = (number*def_qty)/100;
            console.log("inside the openModal: "+selected_product.s_name);
            checkForDuplicateProduct(selected_product);
            closeModal();
            revertDisable();
        });
    // document.querySelector(".js-cancel-btn")
        cancelBtn.addEventListener('click',()=>{
            closeModal();
            revertDisable();
        });

}

function resetButtonEvent(selector) {
    const oldButton = document.querySelector(selector);
    const newButton = oldButton.cloneNode(true);
    oldButton.parentNode.replaceChild(newButton, oldButton);
    return newButton;
}


function disableAll()
{
    const all_products = document.querySelectorAll(".product");
    all_products.forEach(product=>{
        product.setAttribute("inert", null);
    });

}

function revertDisable()
{
    const all_products = document.querySelectorAll(".product");
    all_products.forEach(product=>{
        product.removeAttribute("inert");
    });
}

function closeModal()
{
    const modal = document.querySelector(".modal");

    modal.classList.remove("show");
    // modal.setAttribute("inert", null);
}

function checkForDuplicateProduct(selectedProduct) {
    const display_num = document.querySelector(".js-product-counter");

    // kung ang product tracker kay way sud
    if (product_tracker.length === 0) {
        product_counter++;
        display_num.innerText = product_counter;
        product_tracker.push(selectedProduct);
        return;
    }

    // track kung naay kapariha or dulplicate
    let foundDuplicate = false;

    for (let product of product_tracker) {
        if (product.s_name === selectedProduct.s_name) {
            const total_price = selectedProduct.s_total * 100;
            const product_total_price = product.s_total * 100;

            product.s_qty += selectedProduct.s_qty;
            product.s_total = (product_total_price + total_price) / 100;

            foundDuplicate = true;
            console.log(product);
            break;
        }
    }

    // pag walay kapariha edungag sa product traker
    if (!foundDuplicate) {
        product_counter++;
        display_num.innerText = product_counter;
        product_tracker.push(selectedProduct);
        console.log("Added new product:", selectedProduct);
    }
    
}

document.querySelector(".js-order-btn")
    .addEventListener('click', ()=>{
        generateProductCart();
    });

function generateProductCart()
{
    disableAll();
    const body = document.body;

    let overall_total_price = 0;
    let all_products = '';
    product_tracker.forEach(product => {
        overall_total_price += product.s_total;
        all_products += `Product Name: ${product.s_name}, Price: ${product.s_price}, Qty: ${product.s_qty}, Total Price: ${product.s_total}`;
    });

    let cart_container = `
                        <div class="cart-container">
                            <h2>Cart</h2>
                            <div class="container-products-area">
                                ${generateEachProduct()}
                            </div>
                            <label for="mobile-number">Mobile Number</label>
                            <input type="tel" name="mobile-number" id="mobile-number">
                            <label for="address">Address</label>
                            <input type="text" name="address" id="address">
                            <p class="cart-container-total-price">Total Price: ₱ ${overall_total_price}</p>
                            <div class="cart-btn-area">
                                <button class="place-order">Place order</button>
                                <button class="cancel-btn">Cancel</button>
                            </div>
                        </div>
                        `;
    body.insertAdjacentHTML('beforeend', cart_container);

    document.querySelector(".cancel-btn")
        .addEventListener('click',()=>{
            const products_container = document.querySelector(".cart-container");
            products_container.remove();
            revertDisable();
        });

    document.querySelector(".place-order")
        .addEventListener('click', ()=>{
            const c_number = document.querySelector('#mobile-number').value;
            const c_address = document.querySelector('#address').value;

            if (product_tracker.length === 0)
            {
                alert("Empty cart, Please add some products first!");
                return;
            }
            if (c_number === '' || c_address === '')
            {
                alert("Please provide your mobile number and address!");
                return;
            }
            alert("Order Placed!");

            fetch("php-scripts/send-order-mail.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    cart: product_tracker,
                    total: overall_total_price,
                    mobile_number: c_number,
                    address: c_address
                })
            })
            .then(res => res.text())
            .then(data => console.log("Mail Response:", data))
            .catch(err => console.error("Mail Error:", err));

            product_tracker = [];
            product_counter = product_tracker.length;
            
            const display_num = document.querySelector(".js-product-counter");
            display_num.innerText = product_counter;
            const products_container = document.querySelector(".cart-container");
            products_container.remove();
            revertDisable();
        });

    let remove_btn = document.querySelectorAll(".product-cart-remove-btn");
        
    remove_btn.forEach(btn=>{
        btn.addEventListener('click', ()=>{
            const target_name = btn.dataset.name;
            removeProductFromCart(target_name);
            const products_container = document.querySelector(".cart-container");
            products_container.remove();
            generateProductCart();
            product_counter = product_tracker.length;
            
            const display_num = document.querySelector(".js-product-counter");
            display_num.innerText = product_counter;
        });
    })
}

function generateEachProduct()
{
    let html = '';
    product_tracker.forEach(product=>{
        let product_html = `
                            <div class="product-cart">
                                <div>
                                    <p class="product-cart-name">Name: ${product.s_name}</p>
                                    <p class="product-cart-price">Price: ${product.s_price}</p>
                                    <p class="product-cart-quantity">Quantity: ${product.s_qty}</p>
                                    <p class="product-cart-total-price">Total Price: ${product.s_total}</p>
                                </div>
                                <button class="product-cart-remove-btn" data-name="${product.s_name}">Remove</button>
                            </div>
                            `; 

        html += product_html;
    });
    return html;
}

function removeProductFromCart(name)
{
    let new_product_tracker = product_tracker.filter(product => product.s_name !== name);

    product_tracker = new_product_tracker;
}

// para sa profile
function profile()
{
    const name = document.querySelector(".js-name");
    const email = document.querySelector(".js-email");
    const profile_container = document.querySelector(".profile");

    fetch("./database/account-data.php")
        .then(response => response.json())
        .then(data => {
            
            if (data.logged_in)
            {
                name.innerText = `Username: ${data.user.name}`;
                email.innerText = `Email: ${data.user.email}`;
            } else {
                profile_container.innerHTML = `
                                                <center>
                                                <h2>You're not logged in!</h2>
                                                <p><a href="./login.php">Log in</a> or <a href="signup.html">Sign up</a></p>
                                                </center>
                                                <button class="js-profile-close-btn close-btn">Close</button>
                                            `;

                const close_acc_btn = document.querySelector(".js-profile-close-btn");
                close_acc_btn.addEventListener('click', ()=>{
                    remove_account_box();
                });
            }
        })
}



const account_btn = document.querySelector(".js-account-btn");


function account_box()
{
    const header = document.querySelector("header");

    const account_profile = `
                                <div class="profile">
                                    <div>
                                        <h4>Account</h4>
                                        <p class="js-name">Name: </p>
                                        <p class="js-email">Email: </p>
                                    </div>
                                    <button class="js-logout logout-btn">Log out</button>
                                    <button class="js-profile-close-btn close-btn">Close</button>
                                </div>
                            `;

    header.insertAdjacentHTML('beforeend', account_profile);

    const close_acc_btn = document.querySelector(".js-profile-close-btn");
    close_acc_btn.addEventListener('click', ()=>{
        remove_account_box();
    });

    document.querySelector(".js-logout")
        .addEventListener('click',()=>{
            fetch("php-scripts/logout.php")
                .then(()=>{
                    window.location.href = "index.php";
                })
                .catch(error=>console.error("Log failed: ", error));
        });
}

function remove_account_box()
{
    const box = document.querySelector(".profile");

    box.remove();
}

function account_profile_btns()
{
    account_btn.addEventListener('click', ()=>{
        account_box();
        profile();
    });
}

account_profile_btns();