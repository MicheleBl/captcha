document.addEventListener("DOMContentLoaded", function () {
       const domain = window.location.hostname;
       document.querySelectorAll(".domain").forEach(el => { if (el) el.textContent = domain; });
     });