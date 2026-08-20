let form = document.getElementById("contact-form");

form.onsubmit = function(event) {
  event.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let subject = document.getElementById("subject").value;
  let message = document.getElementById("message").value;

  let error = document.getElementById("error-message");
  let success = document.getElementById("success-message");

  error.textContent = "";
  success.textContent = "";

  if (!name || !email || !phone || !subject || !message) {
    error.textContent = "Please fill in all the fields";
    return;
  }

  success.textContent = "Your message has been sent successfully!";
  form.reset();
};