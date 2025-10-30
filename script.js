// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Page fade-in animation
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  setTimeout(() => {
    document.body.style.transition = 'opacity 1s';
    document.body.style.opacity = '1';
  }, 100);
});

// Login redirect (used in login.html)
function loginRedirect() {
  const role = document.getElementById('role').value;
  if (role === 'student') window.location.href = 'student.html';
  else if (role === 'teacher') window.location.href = 'teacher.html';
}
// Simple Popup Message System
function showPopup(message) {
  const popup = document.createElement("div");
  popup.className = "popup";
  popup.textContent = message;
  document.body.appendChild(popup);
  setTimeout(() => popup.classList.add("show"), 10);
  setTimeout(() => {
    popup.classList.remove("show");
    setTimeout(() => popup.remove(), 500);
  }, 2500);
}

// Handle fake form submits for demo
document.querySelectorAll("form").forEach(form => {
  form.addEventListener("submit", e => {
    e.preventDefault();
    showPopup("✅ Successfully submitted!");
    form.reset();
  });
});
