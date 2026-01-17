// Define the SimpleGreeting Web Component
class SimpleGreeting extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });
    const wrapper = document.createElement('span');
    wrapper.setAttribute('class', 'wrapper');
    const text = document.createElement('p');
    text.textContent = `Hello, ${this.getAttribute('name') || 'World'}!`;
    const style = document.createElement('style');
    style.textContent = `
      .wrapper {
        padding: 15px;
        border: 1px solid #ccc;
        border-radius: 8px;
        background-color: #f9f9f9;
        display: inline-block;
        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      }
      p {
        margin: 0;
        color: #555;
        font-weight: bold;
      }
    `;
    shadow.appendChild(style);
    shadow.appendChild(wrapper);
    wrapper.appendChild(text);
  }
}
customElements.define('simple-greeting', SimpleGreeting);

// Form submission handler
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('affiliate-form');
  const formStatus = document.getElementById('form-status');

  if (form) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault(); // Prevent default form submission

      const formData = new FormData(form);
      const object = {};
      formData.forEach((value, key) => {
        object[key] = value;
      });
      const json = JSON.stringify(object);

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: json
        });

        if (response.ok) {
          formStatus.style.display = 'block';
          formStatus.style.backgroundColor = '#d4edda';
          formStatus.style.borderColor = '#28a745';
          formStatus.style.color = '#155724';
          formStatus.textContent = 'Thank you for your inquiry! We will get back to you soon.';
          form.reset(); // Clear the form
        } else {
          // If Formspree returns an error, it usually provides a JSON response
          const errorData = await response.json();
          formStatus.style.display = 'block';
          formStatus.style.backgroundColor = '#f8d7da';
          formStatus.style.borderColor = '#dc3545';
          formStatus.style.color = '#721c24';
          formStatus.textContent = `Error: ${errorData.error || 'Something went wrong. Please try again.'}`;
        }
      } catch (error) {
        formStatus.style.display = 'block';
        formStatus.style.backgroundColor = '#f8d7da';
        formStatus.style.borderColor = '#dc3545';
        formStatus.style.color = '#721c24';
        formStatus.textContent = `Network error: ${error.message}. Please check your connection.`;
      }
    });
  }
});
