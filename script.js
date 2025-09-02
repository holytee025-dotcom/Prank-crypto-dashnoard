const wallets = { "ABC123": 500000000, "XYZ789": 0, "DEF456": 0 };

let currentWalletId = prompt("Enter your wallet ID (ABC123, XYZ789, DEF456):");
if (!wallets[currentWalletId]) { alert("Invalid wallet ID! Defaulting to ABC123"); currentWalletId = "ABC123"; }

const walletIdDisplay = document.getElementById('wallet-id');
const walletBalanceDisplay = document.getElementById('wallet-balance');
const transactionList = document.getElementById('transaction-list');
const animationContainer = document.getElementById('animation-container');
const notificationContainer = document.getElementById('notification-container');

walletIdDisplay.textContent = currentWalletId;

function updateBalance() { walletBalanceDisplay.textContent = `$${wallets[currentWalletId].toLocaleString()}`; }
updateBalance();

function showNotification(recipientId, amount, senderId) {
    if (recipientId !== currentWalletId) return;
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = `You just received $${amount.toLocaleString()} from Wallet ${senderId}`;
    notificationContainer.appendChild(notification);
    setTimeout(() => notificationContainer.removeChild(notification), 4000);
}

document.getElementById('send-prank-btn').addEventListener('click', () => {
    const recipientId = document.getElementById('recipient-id').value.trim();
    const amount = parseFloat(document.getElementById('send-amount').value);
    if (!wallets[recipientId]) { alert("Recipient wallet ID not found!"); return; }
    if (amount <= 0 || amount > wallets[currentWalletId]) { alert("Invalid amount!"); return; }

    wallets[currentWalletId] -= amount;
    wallets[recipientId] += amount;
    updateBalance();

    const li = document.createElement('li');
    li.textContent = `Sent $${amount.toLocaleString()} to ${recipientId}`;
    transactionList.prepend(li);

    const flying = document.createElement('div');
    flying.className = 'flying-money';
    flying.textContent = `$${amount.toLocaleString()}`;
    animationContainer.appendChild(flying);
    const x = Math.random() * 400 - 200;
    const y = Math.random() * -300;
    flying.style.setProperty('--x', x + 'px');
    flying.style.setProperty('--y', y + 'px');
    setTimeout(() => animationContainer.removeChild(flying), 1000);

    showNotification(recipientId, amount, currentWalletId);
    alert(`Prank funds sent! Recipient ${recipientId} sees incoming $${amount.toLocaleString()}`);
});

const cryptoContainer = document.getElementById('crypto-container');
async function fetchCryptos() {
    const res = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false');
    const data = await res.json();
    cryptoContainer.innerHTML = data.map(coin => `
        <div class="crypto-card">
            <img src="${coin.image}" alt="${coin.name}">
            <h4>${coin.name}</h4>
            <p>${coin.symbol.toUpperCase()}</p>
            <p>$${coin.current_price.toLocaleString()}</p>
        </div>
    `).join('');
}
fetchCryptos();