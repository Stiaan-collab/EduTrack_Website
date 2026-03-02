import { registerUser } from '../admin/db.js';

document.getElementById('registerForm').addEventListener('submit', async (event) => {
  event.preventDefault();

  const username = document.getElementById('username').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;

  const strongPasswordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{6,}$/;
  if (!strongPasswordRegex.test(password)) {
    return alert("Password too weak! Must be 6+ chars, 1 uppercase, 1 special char.");
  }
  if (password !== confirmPassword) return alert("Passwords do not match!");

  try {
    const msg = await registerUser(username, email, password);
    alert(msg);
    window.location.href = "login.html";
  } catch (err) {
    alert(err);
  }
});