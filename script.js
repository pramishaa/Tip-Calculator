
const billInput = document.getElementById("bill");
const tipInput = document.getElementById("tip");
const peopleInput = document.getElementById("people");

const totalOutput = document.getElementById("total");
const tipOutput = document.getElementById("tipAmount");
const billOutput = document.getElementById("billAmount");
const personOutput = document.getElementById("perPerson");

const error = document.getElementById("error");
const calculateBtn = document.getElementById("calculateBtn");

const tipButtons = document.querySelectorAll(".tip-btn");

// Select tip percentage
tipButtons.forEach(button => {
    button.addEventListener("click", function () {

        // Remove active class from all buttons
        tipButtons.forEach(btn => btn.classList.remove("active"));

        // Add active class to selected button
        this.classList.add("active");

        // Get selected percentage
        tipInput.value = this.dataset.tip;

        calculateTip();
    });
});

// Calculate button
calculateBtn.addEventListener("click", calculateTip);

function calculateTip() {

    const bill = parseFloat(billInput.value);
    const percentage = parseFloat(tipInput.value);
    const people = Number(peopleInput.value);

    // Validate input
    if (
        billInput.value.trim() === "" ||
        tipInput.value.trim() === "" ||
        peopleInput.value.trim() === ""
    ) {
        error.textContent = "Please fill in all fields.";
        return;
    }

    if (!Number.isFinite(bill) || bill < 0) {
        error.textContent = "Please enter a valid bill amount.";
        return;
    }

    if (!Number.isFinite(percentage) ||
        percentage < 0 || percentage > 100) {
        error.textContent = "Tip must be between 0% and 100%.";
        return;
    }

    if (!Number.isInteger(people) || people < 1) {
        error.textContent = "Enter a valid number of people.";
        return;
    }

    // Calculate tip
    const tipAmount = bill * percentage / 100;

    // Calculate total
    const total = bill + tipAmount;

    // Calculate amount per person
    const perPerson = total / people;

    // Display results
    error.textContent = "";

    tipOutput.textContent = "Rs. " + tipAmount.toFixed(2);
    billOutput.textContent = "Rs. " + bill.toFixed(2);
    totalOutput.textContent = "Rs. " + total.toFixed(2);
    personOutput.textContent = "Rs. " + perPerson.toFixed(2);
}

// Clear error when user edits inputs
[billInput, tipInput, peopleInput].forEach(input => {
    input.addEventListener("input", () => {
        error.textContent = "";
    });
});
