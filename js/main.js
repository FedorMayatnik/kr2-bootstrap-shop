document.addEventListener('DOMContentLoaded', () => {
  
  const dialog = document.getElementById('order-dialog');
  const openButtons = document.querySelectorAll('[data-product]');
  const closeButton = document.getElementById('close-order-dialog');
  const form = document.getElementById('order-form');
  const selectedProductInput = document.getElementById('selected-product-input');
  const successMessage = document.getElementById('success-message');

  openButtons.forEach(button => {
    button.addEventListener('click', () => {
      const productName = button.getAttribute('data-product');
      
      selectedProductInput.value = productName;
      
      dialog.showModal();
    });
  });

  closeButton.addEventListener('click', () => {
    dialog.close();
    successMessage.hidden = true;
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    successMessage.hidden = false;
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    form.reset();
  });

});