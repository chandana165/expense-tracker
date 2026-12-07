
const expenseForm = document.getElementById("expenseForm");
const transactionList = document.getElementById("transactionList");

const totalBalance = document.getElementById("totalBalance");
const totalIncome = document.getElementById("totalIncome");
const totalExpenses = document.getElementById("totalExpenses");

let transactions = [];

expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value;

    if (!title || !Number.isFinite(amount) || amount <= 0 || !type || !category) {
        alert("Please enter valid transaction details.");
        return;
    }

    const transaction = {
        id: Date.now(),
        title: title,
        amount: amount,
        type: type,
        category: category
    };

    transactions.push(transaction);

    displayTransactions();
    updateDashboard();

    expenseForm.reset();
});

function displayTransactions() {
    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML =
            '<p class="empty-message">No transactions added yet.</p>';
        return;
    }

    transactions.forEach(function(transaction) {
        const item = document.createElement("div");
        item.className = "transaction";

        const info = document.createElement("div");
        info.className = "transaction-info";

        const title = document.createElement("strong");
        title.textContent = transaction.title;

        const category = document.createElement("small");
        category.textContent = transaction.category;

        const amount = document.createElement("span");

        if (transaction.type === "income") {
            amount.className = "positive";
            amount.textContent = "+₹" + transaction.amount.toLocaleString("en-IN");
        } else {
            amount.className = "negative";
            amount.textContent = "-₹" + transaction.amount.toLocaleString("en-IN");
        }

        info.append(title, category);
        item.append(info, amount);

        transactionList.appendChild(item);
    });
}

function updateDashboard() {
    let income = 0;
    let expenses = 0;

    transactions.forEach(function(transaction) {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expenses += transaction.amount;
        }
    });

    const balance = income - expenses;

    totalIncome.textContent = "₹" + income.toLocaleString("en-IN");
    totalExpenses.textContent = "₹" + expenses.toLocaleString("en-IN");
    totalBalance.textContent = "₹" + balance.toLocaleString("en-IN");
}

updateDashboard();
