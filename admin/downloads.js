import { incrementDownloads, getDownloads } from './db.js';

    const userEmail = localStorage.getItem('userEmail');
    const totalDownloadsEl = document.getElementById('totalDownloads');

    getDownloads(userEmail).then(count => {
      totalDownloadsEl.textContent = count || 0;
    });

    document.querySelectorAll('.resource-list a').forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();

        // Increment in DB
        incrementDownloads(userEmail).then(count => {
          totalDownloadsEl.textContent = count;
        });

        // Trigger actual download
        const a = document.createElement('a');
        a.href = this.href;
        a.download = '';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      });
    });