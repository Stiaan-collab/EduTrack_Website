let db;
      const request = indexedDB.open("EduTrackUploadsDB", 1);

      request.onerror = function (event) {
        console.error("Database error:", event.target.error);
      };

      request.onupgradeneeded = function (event) {
        db = event.target.result;
        const store = db.createObjectStore("uploads", {
          keyPath: "assignment",
        });
        store.createIndex("assignment", "assignment", { unique: true });
      };

      request.onsuccess = function (event) {
        db = event.target.result;
        loadUploadedAssignments();
      };

      function loadUploadedAssignments() {
        const tx = db.transaction("uploads", "readonly");
        const store = tx.objectStore("uploads");
        const tableBody = document.querySelector("#uploadedTable tbody");

        store.openCursor().onsuccess = function (e) {
          const cursor = e.target.result;
          if (cursor) {
            const data = cursor.value;

            // Mark assignment as submitted
            const card = document.querySelector(
              `#${data.assignment.replace(" ", "")}`
            );
            if (card) {
              card.innerHTML = `
                <h4>${data.assignment}</h4>
                <div class="submitted-msg">
                  <strong>Already Submitted</strong>
                  <span>File: ${data.fileName}</span>
                  <span>Uploaded: ${data.uploadedTime}</span>
                </div>
              `;
            }

            // Add to table
            const newRow = document.createElement("tr");
            newRow.innerHTML = `
              <td>${data.assignment}</td>
              <td>${data.fileName}</td>
              <td>${data.uploadedTime}</td>
            `;
            tableBody.appendChild(newRow);

            cursor.continue();
          }
        };
      }

      document.addEventListener("DOMContentLoaded", function () {
        const forms = document.querySelectorAll(".uploadForm");
        const tableBody = document.querySelector("#uploadedTable tbody");

        forms.forEach((form) => {
          form.addEventListener("submit", function (e) {
            e.preventDefault();

            const assignmentName = form.dataset.assignment;
            const fileInput = form.querySelector(".fileInput");
            const file = fileInput.files[0];

            if (!file) {
              alert("Please select a file.");
              return;
            }

            const uploadedTime = new Date().toLocaleString();

            // Save to IndexedDB
            const tx = db.transaction("uploads", "readwrite");
            const store = tx.objectStore("uploads");
            store.put({
              assignment: assignmentName,
              fileName: file.name,
              uploadedTime: uploadedTime,
            });

            tx.oncomplete = function () {
              // Replace form with "Already Submitted" message
              const card = form.parentElement;
              card.innerHTML = `
                <h4>${assignmentName}</h4>
                <div class="submitted-msg">
                  <strong>Already Submitted</strong>
                  <span>File: ${file.name}</span>
                  <span>Uploaded: ${uploadedTime}</span>
                </div>
              `;

              // Add to table
              const newRow = document.createElement("tr");
              newRow.innerHTML = `
                <td>${assignmentName}</td>
                <td>${file.name}</td>
                <td>${uploadedTime}</td>
              `;
              tableBody.appendChild(newRow);
            };
          });
        });
      });