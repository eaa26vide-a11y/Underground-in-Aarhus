// ===== dropdowns =====
const accordionButtons = document.querySelectorAll(".accordion-button");

accordionButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // find the panel this button controls
    const panel = document.getElementById(button.getAttribute("aria-controls"));

    panel.hidden = !panel.hidden;
    button.setAttribute("aria-expanded", !panel.hidden);
  });
});

// ===== newsletter =====

const form = document.querySelector(".newsletter");
const message = document.querySelector(".form-message");

form.addEventListener("submit", function (event) {
  event.preventDefault();   // stops the page from reloading

  const email = document.getElementById("email").value.trim();

  if (email === "") {
    message.textContent = "Oops, please write your email first.";
  } else {
    message.textContent = "Yay, you're on the list!";
    form.reset();           // empties the field
  }
});
