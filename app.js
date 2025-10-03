document.getElementById("aventuraForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const formData = new FormData(this);

  fetch("https://script.google.com/macros/s/AKfycbzaAn1wgOn-sEZ4EDC1c3EC_xKKSemexbAbYD6kOuBH9WzItcneaE-ekV10JCiKmwO1qg/exec", {
    method: "POST",
    body: new URLSearchParams(formData) // ⚡ garantiza que Apps Script reciba los valores
  })
  .then(res => res.text())
  .then(msg => {
    alert(msg);
    this.reset();
  })
  .catch(err => {
    alert("❌ Error al enviar datos: " + err);
  });
});
