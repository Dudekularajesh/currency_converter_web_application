// Mock exchange rates (in a real app, you'd fetch from an API)
const exchangeRates = {
    'USD': { 'EUR': 0.85, 'GBP': 0.73, 'JPY': 110.0, 'CAD': 1.25, 'AUD': 1.35, 'CHF': 0.92, 'CNY': 6.45, 'INR': 74.5 },
    'EUR': { 'USD': 1.18, 'GBP': 0.86, 'JPY': 129.5, 'CAD': 1.47, 'AUD': 1.59, 'CHF': 1.08, 'CNY': 7.60, 'INR': 87.8 },
    'GBP': { 'USD': 1.37, 'EUR': 1.16, 'JPY': 150.8, 'CAD': 1.71, 'AUD': 1.85, 'CHF': 1.26, 'CNY': 8.84, 'INR': 102.1 },
    'JPY': { 'USD': 0.0091, 'EUR': 0.0077, 'GBP': 0.0066, 'CAD': 0.011, 'AUD': 0.012, 'CHF': 0.0084, 'CNY': 0.059, 'INR': 0.68 },
    'CAD': { 'USD': 0.80, 'EUR': 0.68, 'GBP': 0.58, 'JPY': 88.0, 'AUD': 1.08, 'CHF': 0.74, 'CNY': 5.16, 'INR': 59.6 },
    'AUD': { 'USD': 0.74, 'EUR': 0.63, 'GBP': 0.54, 'JPY': 81.5, 'CAD': 0.93, 'CHF': 0.68, 'CNY': 4.78, 'INR': 55.2 },
    'CHF': { 'USD': 1.09, 'EUR': 0.93, 'GBP': 0.79, 'JPY': 119.6, 'CAD': 1.36, 'AUD': 1.47, 'CNY': 7.03, 'INR': 81.0 },
    'CNY': { 'USD': 0.16, 'EUR': 0.13, 'GBP': 0.11, 'JPY': 17.0, 'CAD': 0.19, 'AUD': 0.21, 'CHF': 0.14, 'INR': 11.5 },
    'INR': { 'USD': 0.013, 'EUR': 0.011, 'GBP': 0.0098, 'JPY': 1.47, 'CAD': 0.017, 'AUD': 0.018, 'CHF': 0.012, 'CNY': 0.087 }
};

const sourceCurrency = document.getElementById('sourceCurrency');
const targetCurrency = document.getElementById('targetCurrency');
const amountInput = document.getElementById('amountInput');
const convertButton = document.getElementById('convertButton');
const swapButton = document.getElementById('swapButton');
const resultSection = document.getElementById('resultSection');
const resultAmount = document.getElementById('resultAmount');
const rateInfo = document.getElementById('rateInfo');
const errorMessage = document.getElementById('errorMessage');

function showLoading() {
    resultSection.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <span>Converting...</span>
        </div>
    `;
}

function showError(message) {
    resultSection.innerHTML = `
        <div class="result-label">Converted Amount</div>
        <div class="result-amount">--</div>
        <div class="error-message" style="display: block;">${message}</div>
    `;
}

function showResult(amount, fromCurrency, toCurrency, rate) {
    const convertedAmount = (amount * rate).toFixed(2);
    resultSection.innerHTML = `
        <div class="result-label">Converted Amount</div>
        <div class="result-amount">${convertedAmount} ${toCurrency}</div>
        <div class="rate-info">1 ${fromCurrency} = ${rate.toFixed(4)} ${toCurrency}</div>
    `;
}

function convertCurrency() {
    const amount = parseFloat(amountInput.value);
    const from = sourceCurrency.value;
    const to = targetCurrency.value;

    // Validation
    if (!amount || amount <= 0) {
        showError('Please enter a valid amount greater than 0.');
        return;
    }

    if (from === to) {
        showResult(amount, from, to, 1);
        return;
    }

    // Show loading
    showLoading();

    // Simulate API call delay
    setTimeout(() => {
        try {
            const rate = exchangeRates[from][to];
            if (rate) {
                showResult(amount, from, to, rate);
            } else {
                showError('Exchange rate not available for this currency pair.');
            }
        } catch (error) {
            showError('Failed to fetch exchange rates. Please try again.');
        }
    }, 800);
}

function swapCurrencies() {
    const temp = sourceCurrency.value;
    sourceCurrency.value = targetCurrency.value;
    targetCurrency.value = temp;
    
    // Auto-convert if amount is entered
    if (amountInput.value) {
        convertCurrency();
    }
}

// Event listeners
convertButton.addEventListener('click', convertCurrency);
swapButton.addEventListener('click', swapCurrencies);

amountInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        convertCurrency();
    }
});

// Auto-convert when currency selection changes (if amount is entered)
sourceCurrency.addEventListener('change', () => {
    if (amountInput.value) convertCurrency();
});

targetCurrency.addEventListener('change', () => {
    if (amountInput.value) convertCurrency();
});

// Real-time validation
amountInput.addEventListener('input', () => {
    const amount = parseFloat(amountInput.value);
    if (amount && amount > 0) {
        convertButton.disabled = false;
    } else {
        convertButton.disabled = true;
    }
});

// Initialize
convertButton.disabled = true;
