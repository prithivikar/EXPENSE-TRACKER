let total = 0;

function addExpense() {
    const name = document.getElementById("expenseName").value;
    const amount = document.getElementById("expenseAmount").value;
    const category = document.getElementById("expenseCategory").value;

    if (name === "" || amount === "") {
        alert("Please fill all fields");
        return;
    }

    const expenseList = document.getElementById("expenseList");

    const li = document.createElement("li");
    li.innerHTML = `
        <span>${category} ${name} - ₹${amount}</span>
        <button class="delete-btn" onclick="deleteExpense(this, ${amount})">❌</button>
    `;

    expenseList.appendChild(li);

    total += parseFloat(amount);
    document.getElementById("totalAmount").innerText = total;

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
}

function deleteExpense(btn, amount) {
    btn.parentElement.remove();
    total -= parseFloat(amount);
    document.getElementById("totalAmount").innerText = total;
}
