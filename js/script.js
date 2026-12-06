// 1) Muestra el botón flotante de WhatsApp al bajar la página
const waFloat = document.getElementById('wa-float');
const toggleFloat = () => waFloat.classList.toggle('show', window.scrollY > 500);
window.addEventListener('scroll', toggleFloat, { passive: true });
toggleFloat();

// 2) FAQ: solo una pregunta abierta a la vez
const items = document.querySelectorAll('.faq details');
items.forEach(d => d.addEventListener('toggle', () => {
  if (d.open) items.forEach(o => { if (o !== d) o.open = false; });
}));

// 3) Número de WhatsApp: cámbialo aquí y se actualizan ambos botones
const WHATSAPP_NUMBER = '57XXXXXXXXXX'; // ej. 573001234567
const msg = encodeURIComponent('Hola, quiero conocer Juntic POS');
['wa-main', 'wa-float'].forEach(id => {
  document.getElementById(id).href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
});
