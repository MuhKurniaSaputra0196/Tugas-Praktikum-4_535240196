document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();

  
  const status = document.getElementById("form-status");
  status.textContent = "Sending...";
  setTimeout(() => {
    status.textContent = "Message sent successfully!";
    this.reset();
  }, 1500);
});

const menuToggle = document.getElementById('menu-toggle');
const navbarList = document.querySelector('.navbar ul');

menuToggle.addEventListener('click', () => {
  navbarList.classList.toggle('show');
});
