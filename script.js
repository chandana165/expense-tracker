
const STORAGE_KEY = "expenseTrackerTransactions";

let transactions = [];

const transactionForm = document.getElementById("transaction-form");
const transactionList = document.getElementById("transaction-list");

const totalBalance = document.getElementById("total-balance");
const totalIncome = document.getElementById("total-income");
const totalExpense = document.getElementById("total-expense");

const filterType = document.getElementById("filter-type");
const searchInput = document.getElementById("search-input");

const transactionCount = document.getElementById("transaction-count");
const clearAllBtn = document.getElementById("clear-all-btn");
const formMessage = document.getElementById("form-message");

function loadTransactions() {
    try {
        const savedTransactions = localStorage.getItem(STORAGE_KEY);

        if (savedTransactions !== null) {
            const parsedTransactions = JSON.parse(savedTransactions);

            if (!Array.isArray(parsedTransactions)) {
                throw new Error("Invalid transaction data");
            }

            transactions = parsedTransactions.filter(transaction => {
                return (
                    transaction &&
                    Number.isFinite(Number(transaction.id)) &&
                    typeof transaction.title === "string" &&
                    transaction.title.trim() !== "" &&
                    Number.isFinite(Number(transaction.amount)) &&
                    Number(transaction.amount) > 0 &&
                    ["income", "expense"].includes(transaction.type) &&
                    typeof transaction.category === "string"
                );
            });
        } else {
            transactions = [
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

            saveTransactions();
        }
    } catch (error) {
        console.error("Unable to load transactions:", error);
        transactions = [];
        alert("Saved data could not be loaded. Starting with an empty list.");
    }
}

function saveTransactions() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(transactions)
        );

        return true;
    } catch (error) {
        console.error("Unable to save transactions:", error);
        alert("Unable to save data. Browser storage may be unavailable or full.");
        return false;
    }
}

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

function updateTransactionCount() {
    const count = transactions.length;

    transactionCount.textContent =
        `${count} ${count === 1 ? "transaction" : "transactions"}`;

    clearAllBtn.disabled = count === 0;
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

        emptyMessage.textContent =
            transactions.length === 0
                ? "No transactions yet. Add your first transaction!"
                : "No matching transactions found.";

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
        deleteButton.setAttribute(
            "aria-label",
            `Delete ${transaction.title}`
        );

        li.appendChild(info);
        li.appendChild(amount);
        li.appendChild(deleteButton);

        transactionList.appendChild(li);
    });
}

function showMessage(message, type = "error") {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
}

transactionForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value;

    if (!title || title.length > 60) {
        showMessage("Please enter a title with up to 60 characters.");
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        showMessage("Please enter a valid amount greater than zero.");
        return;
    }

    if (!type || !category) {
        showMessage("Please select a transaction type and category.");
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

    if (!saveTransactions()) {
        transactions.pop();
        return;
    }

    transactionForm.reset();

    showMessage("Transaction added successfully!", "success");

    updateDashboard();
});

transactionList.addEventListener("click", function(event) {
    if (event.target.classList.contains("delete-btn")) {
        const id = Number(event.target.dataset.id);

        const transaction = transactions.find(item => item.id === id);

        if (!transaction) {
            return;
        }

        const confirmed = confirm(
            `Are you sure you want to delete "${transaction.title}"?`
        );

        if (!confirmed) {
            return;
        }

        const previousTransactions = [...transactions];

        transactions = transactions.filter(item => item.id !== id);

        if (!saveTransactions()) {
            transactions = previousTransactions;
            return;
        }

        updateDashboard();
    }
});

clearAllBtn.addEventListener("click", function() {
    if (transactions.length === 0) {
        return;
    }

    const confirmed = confirm(
        "Are you sure you want to delete all transactions? This cannot be undone."
    );

    if (!confirmed) {
        return;
    }

    const previousTransactions = [...transactions];

    transactions = [];

    if (!saveTransactions()) {
        transactions = previousTransactions;
        return;
    }

    searchInput.value = "";
    filterType.value = "all";

    updateDashboard();

    showMessage("All transactions cleared.", "success");
});

filterType.addEventListener("change", function() {
    displayTransactions();
});

searchInput.addEventListener("input", function() {
    displayTransactions();
});

function updateDashboard() {
    calculateSummary();
    updateTransactionCount();
    displayTransactions();
}

loadTransactions();
updateDashboard();
