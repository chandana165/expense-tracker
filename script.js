
let transactions = [
    {
        id: 1,
        title: "Salary",
        amount: 25000,
        type: "income",
        category: "Salary"
    },
    {
        id: 2,
        title: "Shopping",
        amount: 3000,
        type: "expense",
        category: "Shopping"
    },
    {
        id: 3,
        title: "Food",
        amount: 2000,
        type: "expense",
        category: "Food"
    },
    {
        id: 4,
        title: "Freelance",
        amount: 5000,
        type: "income",
        category: "Freelance"
    }
];

const transactionForm = document.getElementById("transaction-form");
const transactionList = document.getElementById("transaction-list");

const totalBalance = document.getElementById("total-balance");
const totalIncome = document.getElementById("total-income");
const totalExpense = document.getElementById("total-expense");

function calculateSummary() {
    let income = 0;
    let expenses = 0;

    transactions.forEach(transaction => {
        if (transaction.type === "income") {
            income += Number(transaction.amount);
        } else if (transaction.type === "expense") {
            expenses += Number(transaction.amount);
        }
    });

    let balance = income - expenses;

    totalIncome.textContent = `₹${income.toFixed(2)}`;
    totalExpense.textContent = `₹${expenses.toFixed(2)}`;
    totalBalance.textContent = `₹${balance.toFixed(2)}`;
}

function displayTransactions() {
    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML =
            '<li class="empty-message">No transactions found.</li>';
        return;
    }

    transactions.forEach(transaction => {
        const li = document.createElement("li");
        li.classList.add("transaction");

        const amountClass =
            transaction.type === "income" ? "positive" : "negative";

        const sign =
            transaction.type === "income" ? "+" : "-";

        li.innerHTML = `
            <div class="transaction-info">
                <h3>${transaction.title}</h3>
                <p>${transaction.category}</p>
            </div>

            <span class="${amountClass}">
                ${sign}₹${Number(transaction.amount).toFixed(2)}
            </span>

            <button class="delete-btn" data-id="${transaction.id}">
                Delete
            </button>
        `;

        transactionList.appendChild(li);
    });
}

transactionForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value;

    if (!title || !Number.isFinite(amount) || amount <= 0 || !type || !category) {
        alert("Please enter valid transaction details.");
        return;
    }

    const newTransaction = {
        id: Date.now(),
        title: title,
        amount: amount,
        type: type,
        category: category
    };

    transactions.push(newTransaction);

    transactionForm.reset();

    updateDashboard();
});

transactionList.addEventListener("click", function(event) {
    if (event.target.classList.contains("delete-btn")) {
        const id = Number(event.target.dataset.id);

        transactions = transactions.filter(transaction => {
            return transaction.id !== id;
        });

        updateDashboard();
    }
});

function updateDashboard() {
    calculateSummary();
    displayTransactions();
}

updateDashboard();
