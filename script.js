const amountRange = document.querySelector('#amountRange');
const amountValue = document.querySelector('#amountValue');
const rateRange = document.querySelector('#rateRange');
const rateValue = document.querySelector('#rateValue');
const tenureRange = document.querySelector('#tenureRange');
const tenureValue = document.querySelector('#tenureValue');

const emiValue = document.querySelector('#emiValue');
const principalAmount = document.querySelector('#principalAmount');
const totalInterest = document.querySelector('#totalInterest');
const totalPayment = document.querySelector('#totalPayment');
const principalLegend = document.querySelector('#principalLegend');
const interestLegend = document.querySelector('#interestLegend');
const donutTotal = document.querySelector('#donutTotal');
const paymentChart = document.querySelector('#paymentChart');

const rupee = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

function compactRupees(value) {
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(2).replace(/\.00$/, '')}Cr`;
  if (value >= 100000) return `₹${(value / 100000).toFixed(2).replace(/\.00$/, '')}L`;
  if (value >= 1000) return `₹${(value / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  return `₹${rupee.format(value)}`;
}

function setRangeFill(range) {
  const percentage = ((range.value - range.min) / (range.max - range.min)) * 100;
  range.style.setProperty('--fill', `${percentage}%`);
}

function calculate() {
  const principal = Math.max(1, Number(amountValue.value) || 0);
  const annualRate = Math.max(0, Number(rateValue.value) || 0);
  const years = Math.max(1, Number(tenureValue.value) || 1);
  const months = years * 12;
  const monthlyRate = annualRate / 12 / 100;

  let emi;
  if (monthlyRate === 0) {
    emi = principal / months;
  } else {
    emi = principal * monthlyRate * Math.pow(1 + monthlyRate, months) /
      (Math.pow(1 + monthlyRate, months) - 1);
  }

  const payable = emi * months;
  const interest = Math.max(0, payable - principal);
  const principalShare = principal / payable * 360;

  emiValue.textContent = rupee.format(Math.round(emi));
  principalAmount.textContent = `₹${rupee.format(principal)}`;
  totalInterest.textContent = `₹${rupee.format(Math.round(interest))}`;
  totalPayment.textContent = `₹${rupee.format(Math.round(payable))}`;
  principalLegend.textContent = compactRupees(principal);
  interestLegend.textContent = compactRupees(interest);
  donutTotal.textContent = compactRupees(payable);
  paymentChart.style.background = `conic-gradient(#d3a353 0deg ${principalShare}deg, #78a995 ${principalShare}deg 360deg)`;
}

function bindPair(range, number) {
  range.addEventListener('input', () => {
    number.value = range.value;
    setRangeFill(range);
    calculate();
  });

  number.addEventListener('input', () => {
    const min = Number(number.min);
    const max = Number(number.max);
    const value = Number(number.value);
    if (number.value !== '' && value >= min && value <= max) {
      range.value = number.value;
      setRangeFill(range);
      calculate();
    }
  });
}

bindPair(amountRange, amountValue);
bindPair(rateRange, rateValue);
bindPair(tenureRange, tenureValue);

[amountRange, rateRange, tenureRange].forEach(setRangeFill);
calculate();
