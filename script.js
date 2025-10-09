// Auto-calculate pricing when base price or commission changes
function calculatePricing() {
  const precioBase = parseFloat(document.querySelector('input[name="precio"]').value) || 0;
  const porcentaje = parseFloat(document.querySelector('select[name="porcentaje"]').value) || 0;
  const dynamicExample = document.getElementById('dynamicExample');

  if (precioBase > 0 && porcentaje > 0) {
    // Calcular precio de venta: precio_base / (1 - porcentaje/100)
    const precioVenta = precioBase / (1 - porcentaje / 100);
    const ganancia = precioVenta - precioBase;

    document.querySelector('input[name="precioVenta"]').value =
      new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(precioVenta);
    document.querySelector('input[name="gananciaJexpedition"]').value =
      new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(ganancia);

    // Update dynamic example with user's data
    const precioBaseFormatted = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(precioBase);
    const precioVentaFormatted = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(precioVenta);
    const gananciaFormatted = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(ganancia);

    dynamicExample.innerHTML = `
      <strong>Con tus datos:</strong> Si tu precio base es ${precioBaseFormatted} y das ${porcentaje}%:<br>
      • Precio de venta: ${precioVentaFormatted}<br>
      • El ${porcentaje}% de ${precioVentaFormatted} = ${gananciaFormatted} (lo que das)<br>
      • Te quedas con: ${precioBaseFormatted} (tu precio base)
    `;
  } else {
    dynamicExample.innerHTML = '<strong>Ejemplo:</strong> Ingresa un precio base y selecciona una comisión para ver el cálculo aquí.';
  }
}

// Show/hide "Otro tipo" field
document.querySelector('select[name="tipo"]').addEventListener('change', function() {
  const otroTipoGroup = document.getElementById('otroTipoGroup');
  if (this.value === 'Otro') {
    otroTipoGroup.style.display = 'block';
    document.querySelector('input[name="otroTipo"]').required = true;
  } else {
    otroTipoGroup.style.display = 'none';
    document.querySelector('input[name="otroTipo"]').required = false;
    document.querySelector('input[name="otroTipo"]').value = '';
  }
});

// Add event listeners for pricing calculation
document.querySelector('input[name="precio"]').addEventListener('input', calculatePricing);
document.querySelector('select[name="porcentaje"]').addEventListener('change', calculatePricing);

// Form submission
document.getElementById("aventuraForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // Clear previous error states
  this.querySelectorAll('.field-error').forEach(field => {
    field.classList.remove('field-error');
  });

  // Validate all required fields
  const requiredFields = this.querySelectorAll('[required]');
  let firstEmptyField = null;

  for (let field of requiredFields) {
    // Skip hidden fields
    if (field.offsetParent === null) continue;

    if (!field.value.trim()) {
      firstEmptyField = field;
      break;
    }
  }

  // If there's an empty field, scroll to it and highlight
  if (firstEmptyField) {
    // Add error styling
    firstEmptyField.classList.add('field-error');

    // Scroll to the field
    firstEmptyField.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });

    // Add animation and focus after scroll
    setTimeout(() => {
      firstEmptyField.focus();
      firstEmptyField.style.animation = 'shake 0.6s ease-in-out';

      // Remove animation after it completes
      setTimeout(() => {
        firstEmptyField.style.animation = '';
      }, 600);
    }, 400);

    return; // Stop form submission
  }

  const submitBtn = document.getElementById('submitBtn');
  const successMessage = document.getElementById('successMessage');
  const errorMessage = document.getElementById('errorMessage');

  // Hide previous messages
  successMessage.style.display = 'none';
  errorMessage.style.display = 'none';

  // Show loading state
  submitBtn.innerHTML = '<span class="spinner"></span>Enviando...';
  submitBtn.disabled = true;
  this.classList.add('loading');

  const formData = new FormData(this);

  fetch("https://script.google.com/macros/s/AKfycbzaAn1wgOn-sEZ4EDC1c3EC_xKKSemexbAbYD6kOuBH9WzItcneaE-ekV10JCiKmwO1qg/exec", {
    method: "POST",
    body: new URLSearchParams(formData)
  })
  .then(res => res.text())
  .then(msg => {
    successMessage.style.display = 'block';
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    this.reset();

    // Reset calculated fields
    document.querySelector('input[name="precioVenta"]').value = '';
    document.querySelector('input[name="gananciaJexpedition"]').value = '';
    document.getElementById('otroTipoGroup').style.display = 'none';
  })
  .catch(err => {
    console.error('Error:', err);
    errorMessage.style.display = 'block';
    errorMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
  })
  .finally(() => {
    // Reset button state
    submitBtn.innerHTML = 'Registrar Aventura';
    submitBtn.disabled = false;
    this.classList.remove('loading');
  });
});

// Add smooth animations on input focus and clear error states
document.querySelectorAll('input, select, textarea').forEach(element => {
  element.addEventListener('focus', function() {
    this.parentElement.style.transform = 'scale(1.02)';
    // Clear error state when user starts typing
    this.classList.remove('field-error');
  });

  element.addEventListener('blur', function() {
    this.parentElement.style.transform = 'scale(1)';
  });

  // Also clear error state on input
  element.addEventListener('input', function() {
    this.classList.remove('field-error');
  });
});
