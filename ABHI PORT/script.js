// script.js

// Wait until DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // Add contact form dynamically
  const contactSection = document.querySelector("#contact");

  const form = document.createElement("form");
  form.innerHTML = `
    <h3>Send me a message</h3>
    <label for="name">Name:</label>
    <input type="text" id="name" name="name" required placeholder="Enter your name">

    <label for="email">Email:</label>
    <input type="email" id="email" name="email" required placeholder="Enter your email">

    <label for="message">Message:</label>
    <textarea id="message" name="message" rows="4" required placeholder="Write your message"></textarea>

    <button type="submit">Send</button>
  `;

  // Append form to contact section
  contactSection.appendChild(form);

  // Add response message container
  const responseMsg = document.createElement("p");
  responseMsg.style.marginTop = "10px";
  responseMsg.style.fontWeight = "bold";
  contactSection.appendChild(responseMsg);

  // Form submit event
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();

    if (!name || !email || !message) {
      responseMsg.style.color = "red";
      responseMsg.textContent = "⚠️ Please fill in all fields.";
      return;
    }

    // Basic email validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
      responseMsg.style.color = "red";
      responseMsg.textContent = "⚠️ Please enter a valid email address.";
      return;
    }

    // If everything is valid
    responseMsg.style.color = "green";
    responseMsg.textContent = `✅ Thank you, ${name}! Your message has been sent successfully.`;

    // Reset form fields
    form.reset();
  });
});
