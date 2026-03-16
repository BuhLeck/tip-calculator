const billInput = document.getElementById('bill');
const peopleInput = document.getElementById('people');
const tipButtons = document.querySelectorAll('.tip-btn');
const tipAmountDisplay = document.getElementById('tip-amount');
const totalDisplay = document.getElementById('total');
const perPersonDisplay = document.getElementById('per-person');
const resetBtn = document.getElementById('reset-btn');
const splitToggle = document.getElementById('split-toggle');
const splitSection = document.getElementById('split-section');
const perPersonRow = document.getElementById('per-person-row');

let selectedTip = 0;

tipButtons.forEach(function(button) {
    button.addEventListener('click', function( ) {
        tipButtons.forEach(function(btn) {
            btn.classList.remove('active');
        });
        button.classList.add('active');
        selectedTip = parseFloat(button.dataset.tip);
        calculate();
    });
});

billInput.addEventListener('input', calculate);
peopleInput.addEventListener('input', calculate);

function calculate() {
    const bill = parseFloat(billInput.value);
    const people = parseFloat(peopleInput.value) || 1;

    if (!bill || selectedTip === 0) {
        return;
    }

    const tipAmount = bill * (selectedTip / 100);
    const total = bill + tipAmount;

    tipAmountDisplay.textContent = '$' + tipAmount.toFixed(2);
    totalDisplay.textContent = '$' + total.toFixed(2);

    if (splitToggle.checked && people > 1) {
        const perPerson = total / people;
        perPersonDisplay.textContent = '$' + perPerson.toFixed(2);
    }
}

resetBtn.addEventListener('click', function() {
    billInput.value = '';
    peopleInput.value = '';
    selectedTip = 0;
    splitToggle.checked = false;
    splitSection.classList.remove('open');
    perPersonRow.classList.remove('open');
    tipButtons.forEach(function(btn) {
        btn.classList.remove('active');
    });
    tipAmountDisplay.textContent = '$0.00';
    totalDisplay.textContent = '$0.00';
    perPersonDisplay.textContent = '$0.00';
});

splitToggle.addEventListener('change', function() {
    if (splitToggle.checked) {
        splitSection.classList.add('open');
        perPersonRow.classList.add('open');
        peopleInput.value = 2;
    } else {
        splitSection.classList.remove('open');
        perPersonRow.classList.remove('open');
        peopleInput.value = '';
        perPersonDisplay.textContent = '$0.00';
    }
    calculate();
})