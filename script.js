const form = document.getElementById("transactionForm");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const list = document.getElementById("list");
const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const clearBtn = document.getElementById("clearBtn");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

renderTransactions();

form.addEventListener("submit", e => {
    e.preventDefault();
    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    if (!title || amount <= 0) return alert("Enter valid details");

    const transaction = { id: Date.now(), title, amount, type };
    transactions.push(transaction);
    saveAndRender();

    titleInput.value = "";
    amountInput.value = "";
});

function renderTransactions() {
    list.innerHTML = "";
    let income = 0, expense = 0;

    transactions.forEach(t => {
        if(t.type === "income") income += t.amount;
        else expense += t.amount;

        const li = document.createElement("li");
        li.innerHTML = `
            <span>${t.title}</span>
            <span class="amount ${t.type}">${t.type==='income'?'+':'-'} Rs ${t.amount}</span>
            <span class="delete">×</span>
        `;
        li.querySelector(".delete").addEventListener("click", () => {
            transactions = transactions.filter(tr => tr.id !== t.id);
            saveAndRender();
        });
        list.appendChild(li);
    });

    balanceEl.textContent = `Rs ${income - expense}`;
    incomeEl.textContent = `Rs ${income}`;
    expenseEl.textContent = `Rs ${expense}`;
}

function saveAndRender() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
    renderTransactions();
}

clearBtn.addEventListener("click", () => {
    if(confirm("Clear all transactions?")){
        transactions = [];
        saveAndRender();
    }
});
