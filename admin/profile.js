import { loginUser } from "../admin/db.js";

      let db;
      const request = indexedDB.open("EduTrackDB", 1);

      request.onerror = function (event) {
        console.error("Database error:", event.target.error);
      };

      request.onupgradeneeded = function (event) {
        db = event.target.result;
        const usersStore = db.createObjectStore("users", { keyPath: "email" });
        usersStore.createIndex("email", "email", { unique: true });
      };

      request.onsuccess = function (event) {
        db = event.target.result;
        loadProfile();
      };

      function loadProfile() {
        const email = sessionStorage.getItem("userEmail");
        if (!email) {
          alert("No user logged in!");
          window.location.href = "../public/login.html";
          return;
        }

        const tx = db.transaction("users", "readonly");
        const store = tx.objectStore("users");
        const getRequest = store.get(email);

        getRequest.onsuccess = function (e) {
          const user = e.target.result;
          if (user) {
            document.getElementById("profileName").textContent =
              user.username || "User";
            document.getElementById("profileEmail").textContent = user.email;
            document.getElementById("userEmailP").textContent = user.email;

            const contactEmailEl = document.querySelector(
              ".contact-info p i.fa-envelope"
            ).parentElement;
            contactEmailEl.innerHTML = `<i class="fa-solid fa-envelope"></i> ${user.email}`;
          }
        };
      }

      const logoutBtn = document.getElementById("logoutBtnP");
      if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
          sessionStorage.removeItem("loggedIn");
          sessionStorage.removeItem("userEmail");
          window.location.href = "../public/login.html";
        });
      }