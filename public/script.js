async function getTransactions() {
    const response = await fetch('/api/transactions');
    const data = await response.json();

    const list = document.getElementById('transaction-list');
    list.innerHTML = '';

    data.forEach(item => {
        const li = document.createElement('li');
        li.className = 'item ' + item.type;
        li.innerHTML = `
            <span>${item.description}</span>
            <span>₹${item.amount}</span>
        `;
        list.appendChild(li);
    });
}

async function addTransaction() {
    const description = document.getElementById('desc').value;
    const amount = document.getElementById('amt').value;
    const type = document.getElementById('type').value;

    if (!description || !amount) {
        alert('Fill all fields');
        return;
    }

    await fetch('/api/transactions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            description,
            amount,
            type
        })
    });

    // Clear inputs
    document.getElementById('desc').value = '';
    document.getElementById('amt').value = '';

    // Refresh list
    getTransactions();
}

// Load on start
getTransactions();
