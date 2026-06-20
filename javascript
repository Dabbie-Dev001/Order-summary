// Buttons
const paymentBtn = document.getElementById("paymentBtn");
const cancelBtn = document.getElementById("cancelBtn");
const changePlan = document.getElementById("changePlan");

// Proceed to Payment
paymentBtn.addEventListener("click", () => {
  alert("Redirecting to payment page...");
});

// Cancel Order
cancelBtn.addEventListener("click", () => {
  const confirmCancel = confirm(
    "Are you sure you want to cancel your order?"
  );

  if (confirmCancel) {
    alert("Order cancelled successfully.");
  }
});

// Change Plan
changePlan.addEventListener("click", (e) => {
  e.preventDefault();

  const plan = prompt(
    "Choose a plan:\n1. Annual Plan ($59.99/year)\n2. Monthly Plan ($5.99/month)"
  );

  const planTitle = document.querySelector(".plan-info h2");
  const planPrice = document.querySelector(".plan-info p");

  if (plan === "1") {
    planTitle.textContent = "Annual Plan";
    planPrice.textContent = "$59.99/year";
  } else if (plan === "2") {
    planTitle.textContent = "Monthly Plan";
    planPrice.textContent = "$5.99/month";
  } else {
    alert("Invalid selection.");
  }
});
