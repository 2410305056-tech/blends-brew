'use strict';

// Loaded by server.js after the existing app.js. Keeps the current visual frontend intact while
// making form submissions and cart checkout call the backend over the same origin.
(() => {
  async function postJson(url, payload) {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || 'Request failed. Please try again.');
    return result;
  }

  function showMessage(message) {
    window.alert(message);
  }

  // Replace the former visual-only confirmation with a real reservation request.
  window.handleReservation = async function handleReservation(event) {
    event.preventDefault();
    const form = document.getElementById('reservationForm');
    const submit = form?.querySelector('[type="submit"]');
    if (!form) return;
    if (submit) submit.disabled = true;
    try {
      const data = Object.fromEntries(new FormData(form).entries());
      // Existing markup uses IDs but does not set name attributes, so read those fields directly.
      for (const key of ['name', 'email', 'phone', 'date', 'time', 'guests', 'occasion', 'requests']) {
        const field = document.getElementById(key);
        if (field) data[key] = field.value;
      }
      await postJson('/api/reservations', data);
      form.style.display = 'none';
      const success = document.getElementById('formSuccess');
      if (success) {
        success.classList.add('show');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } catch (error) {
      showMessage(error.message);
    } finally {
      if (submit && form.style.display !== 'none') submit.disabled = false;
    }
  };

  // Cart contents are read from the rendered cart panel. The server validates every item and
  // calculates the authoritative total from its own menu catalog.
  document.addEventListener('click', async (event) => {
    const button = event.target.closest('.cart-checkout');
    if (!button) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const panel = document.getElementById('cartPanel');
    const items = Array.from(panel?.querySelectorAll('.cart-item') || []).map((row) => ({
      name: row.querySelector('.cart-item-name')?.textContent?.trim(),
      quantity: Number(row.querySelector('.qty-num')?.textContent)
    })).filter((item) => item.name && Number.isInteger(item.quantity) && item.quantity > 0);
    if (!items.length) return showMessage('Your cart is empty. Add items from the menu first.');

    button.disabled = true;
    try {
      const result = await postJson('/api/orders', { items });
      showMessage(`${result.message}\nOrder reference: ${result.order.id}\nTotal: ₹${result.order.total}`);
    } catch (error) {
      showMessage(error.message);
    } finally {
      button.disabled = false;
    }
  }, true);
})();
