/* Responsive Navbar */

@media screen and (max-width:768px) {

.nav-links {

display: none;

flex-direction: column;

background: #333;

position: absolute;

top: 60px;

right: 0;

width: 200px;

}

.nav-links.show {

display: flex;

}

.menu-toggle {

display: block;

}

// Toggle mobile menu

const menu Toggle = document.getElementById("menu-toggle"); const navLinks = document.getElementById("nav-links");

menu Toggle.addEventListener("click", () => {

navLinks.classList.toggle("show"); });

// Simple contact form validation
  
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (e) => {

e.preventDefault();

const name = document.getElementById("name").value.trim(); const email = document.getElementById("email").value.trim(); const message = document.getElementById("message").value.trim();

if (name && email && message) { 
  
  formStatus.textContent = "✅ Message sent successfully!";

formStatus.style.color = "green"; contactForm.reset();

} 
  
  else {

formStatus.textContent="❌ Please fill in all fields.";

formStatus.style.clolor = "red";

}

});