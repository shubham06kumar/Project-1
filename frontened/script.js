const balance = document.getElementById('total-balance');
const list = document.getElementById('list');
const form = document.getElementById('exp-form');
const themeToggle = document.getElementById('theme-toggle');

// State management
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

// Initialize Chart
const ctx = document.getElementById('financeChart').getContext('2d');
let myChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: ['Income', 'Expenses'],
        datasets: [{
            data: [0, 0],
            backgroundColor: ['#10b981', '#ef4444']
        }]
    }
});

function updateUI() {
    list.innerHTML = '';
    let total = 0;
    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {
        const sign = transaction.amount < 0 ? '-' : '+';
        const item = document.createElement('li');
        item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');
        
        item.innerHTML = `
            ${transaction.desc} <span>${sign}$${Math.abs(transaction.amount)}</span>
        `;
        list.appendChild(item);

        if (transaction.amount > 0) income += transaction.amount;
        else expense += Math.abs(transaction.amount);
        total += transaction.amount;
    });

    balance.innerText = `$${total.toFixed(2)}`;
    updateChart(income, expense);
}

function updateChart(inc, exp) {
    myChart.data.datasets[0].data = [inc, exp];
    myChart.update();
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const newTransaction = {
        id: Date.now(),
        desc: document.getElementById('desc').value,
        amount: parseFloat(document.getElementById('amount').value),
        category: document.getElementById('category').value
    };

    transactions.push(newTransaction);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    updateUI();
    form.reset();
});

// Dark Mode logic
themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const targetTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', targetTheme);
});

updateUI();