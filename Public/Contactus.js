   document
        .getElementById("contactForm")
        .addEventListener("submit", function (e) {
          e.preventDefault();
          alert(
            "Message sent successfully.\nOur team will get in touch shortly"
          );
          this.reset();
        });