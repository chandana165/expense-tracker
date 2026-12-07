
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

const filterType = document.getElementById("filter-type");
const searchInput = document.getElementById("search-input");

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

    const balance = income - expenses;

    totalIncome.textContent = `₹${income.toFixed(2)}`;
    totalExpense.textContent = `₹${expenses.toFixed(2)}`;
    totalBalance.textContent = `₹${balance.toFixed(2)}`;
}

function displayTransactions() {
    transactionList.innerHTML = "";

    const selectedFilter = filterType.value;
    const searchText = searchInput.value.trim().toLowerCase();

    const filteredTransactions = transactions.filter(transaction => {
        const matchesFilter =
            selectedFilter === "all" ||
            transaction.type === selectedFilter;

        const matchesSearch =
            transaction.title.toLowerCase().includes(searchText) ||
            transaction.category.toLowerCase().includes(searchText);

        return matchesFilter && matchesSearch;
    });

    if (filteredTransactions.length === 0) {
        const emptyMessage = document.createElement("li");
        emptyMessage.className = "empty-message";
        emptyMessage.textContent = "No matching transactions found.";
        transactionList.appendChild(emptyMessage);
        return;
    }

    filteredTransactions.forEach(transaction => {
        const li = document.createElement("li");
        li.className = "transaction";

        const info = document.createElement("div");
        info.className = "transaction-info";

        const title = document.createElement("h3");
        title.textContent = transaction.title;

        const category = document.createElement("p");
        category.textContent = transaction.category;

        info.appendChild(title);
        info.appendChild(category);

        const amount = document.createElement("span");
        const isIncome = transaction.type === "income";

        amount.className = isIncome ? "positive" : "negative";
        amount.textContent =
            `${isIncome ? "+" : "-"}₹${Number(transaction.amount).toFixed(2)}`;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.dataset.id = transaction.id;

        li.appendChild(info);
        li.appendChild(amount);
        li.appendChild(deleteButton);

        transactionList.appendChild(li);
    });
}

transactionForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value;

    if (
        !title ||
        !Number.isFinite(amount) ||
        amount <= 0 ||
        !type ||
        !category
    ) {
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

filterType.addEventListener("change", function() {
    displayTransactions();
});

searchInput.addEventListener("input", function() {
    displayTransactions();
});

function updateDashboard() {
    calculateSummary();
    displayTransactions();
}

updateDashboard();
