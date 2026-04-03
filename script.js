// AUTO TOTAL
document.addEventListener("input", function () {
    let qty = document.getElementById("quantity");
    let price = document.getElementById("price");
    let total = document.getElementById("total");

    if (qty && price && total) {
        total.value = (qty.value * price.value) || "";
    }
});

// SAVE / EDIT BILL
let form = document.getElementById("billForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        let reader = new FileReader();
        let file = document.getElementById("image").files[0];

        reader.onload = function () {
            let bill = {
                name: customerName.value,
                phone: phone.value,
                product: product.value,
                quantity: quantity.value,
                price: price.value,
                total: total.value,
                date: date.value,
                image: reader.result
            };

            let bills = JSON.parse(localStorage.getItem("bills")) || [];
            let editIndex = localStorage.getItem("editIndex");

            if (editIndex !== null) {
                bills[editIndex] = bill;
                localStorage.removeItem("editIndex");
            } else {
                bills.push(bill);
            }

            localStorage.setItem("bills", JSON.stringify(bills));
            alert("Saved!");
            form.reset();
        };

        reader.readAsDataURL(file);
    });
}

// LOAD TABLE
function loadTable() {
    let table = document.querySelector("#billTable tbody");
    if (!table) return;

    let bills = JSON.parse(localStorage.getItem("bills")) || [];
    table.innerHTML = "";

    bills.forEach((b, i) => {
        table.innerHTML += `
        <tr>
            <td>${b.name}</td>
            <td>${b.phone}</td>
            <td>${b.product}</td>
            <td>${b.quantity}</td>
            <td>${b.price}</td>
            <td>${b.total}</td>
            <td>${b.date}</td>
            <td><img src="${b.image}"></td>
            <td>
                <button onclick="editBill(${i})">Edit</button>
                <button onclick="deleteBill(${i})">Delete</button>
                <button onclick="printBill(${i})">Print</button>
            </td>
        </tr>`;
    });
}

// SEARCH
let search = document.getElementById("search");
if (search) {
    search.addEventListener("input", function () {
        let value = this.value.toLowerCase();
        let rows = document.querySelectorAll("#billTable tbody tr");

        rows.forEach(row => {
            row.style.display = row.innerText.toLowerCase().includes(value) ? "" : "none";
        });
    });
}

// DELETE
function deleteBill(i) {
    let bills = JSON.parse(localStorage.getItem("bills")) || [];
    bills.splice(i, 1);
    localStorage.setItem("bills", JSON.stringify(bills));
    loadTable();
}

// EDIT
function editBill(i) {
    localStorage.setItem("editIndex", i);
    window.location.href = "index.html";
}

// PRINT
function printBill(i) {
    let bills = JSON.parse(localStorage.getItem("bills")) || [];
    let b = bills[i];

    let win = window.open("");
    win.document.write(`
        <h2>Invoice</h2>
        <p>${b.name}</p>
        <p>${b.product}</p>
        <h3>Total: ₹${b.total}</h3>
    `);
    win.print();
}

// DASHBOARD
let count = document.getElementById("count");
let revenue = document.getElementById("revenue");

if (count && revenue) {
    let bills = JSON.parse(localStorage.getItem("bills")) || [];
    count.innerText = bills.length;

    let total = bills.reduce((sum, b) => sum + Number(b.total || 0), 0);
    revenue.innerText = total;
}

// INIT
loadTable();