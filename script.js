document.addEventListener('DOMContentLoaded', () => {
  console.log("Blog 'Gerações em Foco' carregado.");

  // Exemplo: efeito no botão de inscrição da newsletter
  const form = document.querySelector('.newsletter-widget form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = form.querySelector('input[type="email"]');
      alert(`Obrigado por se inscrever, ${emailInput.value}! Em breve você receberá novidades.`);
      emailInput.value = '';
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("nav-toggle");
  const navMenu = document.querySelector(".nav-menu");

  toggleBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
});
