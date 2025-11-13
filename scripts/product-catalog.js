
// kini ang mag hawid sa tanan products gikan sa database
const products_array = [];

fetch("../database/get-products.php")
    .then(response => response.json())
    .then(data => {
        // e add ang mga products sa array na gikan sa database
        products_array.push(...data);

        // Pang gama og HTML
        let html = "";
        products_array.forEach(product=>{
            html += `
                    <tr>
                        <td><input type="text" disabled value="${product.id}"></td>
                        <td><input type="text" disabled value="${product.name}" class="name-field"></td>
                        <td><input type="text" disabled value="${product.price}" class="price-field"></td>
                        <td>
                            <button class="edit-btn" data-id="${product.id}">Edit</button>
                            <button class="delete-btn" data-id="${product.id}">Delete</button>
                        </td>
                    </tr>
                    `;
        });

        const target_container = document.querySelector("tbody");
        // gipasa ang mga nagama na products sulod sa table or ang target_container
        target_container.innerHTML = html;

        // nag hawid sa tanan edit button
        const all_edit_button   = document.querySelectorAll(".edit-btn");
        // kini para sa delete button
        const all_delete_button = document.querySelectorAll(".delete-btn");

        // nagbutang og event listner sa tanan edit og delete button para mo function og ma execute ang gipangandoy na mabuhat
        all_edit_button.forEach(btn=>{
            btn.addEventListener('click', ()=>{
                const tr = btn.closest("tr");
                const id = btn.dataset.id;
                const nameInput = tr.querySelector(".name-field");
                const priceInput = tr.querySelector(".price-field");

                if (btn.textContent === "Edit")
                {
                    //e remove ang disabled aron maka edit
                    nameInput.disabled = false;
                    priceInput.disabled = false;
                    btn.textContent = "Save";
                } else {
                    // e save ang values sa product
                    const updatedName = nameInput.value;
                    const updatedPrice = priceInput.value;

                    fetch("../database/edit-product.php", {
                        method: "POST",
                        headers: {"Content-Type": "application/x-www-form-urlencoded"},
                        body: `id=${id}&name=${encodeURIComponent(updatedName)}&price=${encodeURIComponent(updatedPrice)}`
                    })
                    .then(res => res.json())
                    .then(result => {
                        alert(result.message);
                        nameInput.disabled = true;
                        priceInput.disabled = true;
                        btn.textContent = "Edit";
                    });
                }
            });
        });

        all_delete_button.forEach(btn=>{
            btn.addEventListener('click',()=>{
                const id = btn.dataset.id;

                if (!confirm("Are you sure you want to delete this product?")) return;

                fetch("../database/delete-product.php", {
                    method: "POST",
                    headers: { "Content-Type" : "application/x-www-form-urlencoded"},
                    body: `id=${id}`
                })
                .then(res => res.json())
                .then(result => {
                    alert(result.message);
                    // Atong wagtangon ang product na e delete sa table or sa product catalog
                    if (result.success) btn.closest("tr").remove();
                });
            });
        })
})
.catch(error => console.error("Error loading products: ", error));





