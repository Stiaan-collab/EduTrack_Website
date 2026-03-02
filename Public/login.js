import { loginUser } from "../admin/db.js";

      document
        .getElementById("loginForm")
        .addEventListener("submit", async (event) => {
          event.preventDefault();

          const email = document.getElementById("email").value.trim();
          const password = document.getElementById("password").value;

          try {
            const valid = await loginUser(email, password);
            if (!valid) return alert("Wrong email or password!");

            setTimeout(() => {
              sessionStorage.setItem("loggedIn", "true");
              sessionStorage.setItem("userEmail", email);

              window.location.href = "../admin/dashboard.html";
            }, 1000);
          } catch (err) {
            alert("Error accessing database.");
            console.error(err);
          }
        });