



const navLinks = document.querySelector("#navLinks");
const menuBtn = document.querySelector("#menuBtn");
const links = document.querySelectorAll(".nav-links a");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  menuBtn.textContent = navLinks.classList.contains("open") ? "×" : "☰";
});

links.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.textContent = "☰";
  });
});

/* Cierra el menú al volver a escritorio */
window.addEventListener("resize", () => {
  if(window.innerWidth > 768){
    navLinks.classList.remove("open");
    menuBtn.textContent = "☰";
  }
});

/* ===== NAV ACTIVO ===== */
const sections = document.querySelectorAll("section[id]");

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      links.forEach(link => link.classList.remove("active"));
      const active = document.querySelector(
        `.nav-links a[href="#${entry.target.id}"]`
      );
      if(active) active.classList.add("active");
    }
  });
},{
  rootMargin:"-35% 0px -55% 0px"
});

sections.forEach(section => navObserver.observe(section));

/* ===== REVEAL AL HACER SCROLL ===== */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    }
  });
},{
  threshold:.15
});

document.querySelectorAll(".reveal").forEach(el => {
  revealObserver.observe(el);
});

/* ===== CONTADORES ===== */
const counters = document.querySelectorAll("[data-count]");
let countersStarted = false;

const counterObserver = new IntersectionObserver(entries => {
  if(entries.some(entry => entry.isIntersecting) && !countersStarted){
    countersStarted = true;

    counters.forEach(counter => {
      const target = Number(counter.dataset.count);
      const duration = 1500;
      const start = performance.now();

      function update(time){
        const progress = Math.min((time - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.floor(target * eased).toLocaleString("es-MX");

        if(progress < 1){
          requestAnimationFrame(update);
        }else{
          counter.textContent = target.toLocaleString("es-MX") + "+";
        }
      }

      requestAnimationFrame(update);
    });
  }
},{threshold:.5});

document.querySelector(".numbers") &&
counterObserver.observe(document.querySelector(".numbers"));

/* ===== FILTRO DE VEHÍCULOS ===== */
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");

filters.forEach(filter => {
  filter.addEventListener("click", () => {
    filters.forEach(btn => btn.classList.remove("active"));
    filter.classList.add("active");

    const category = filter.dataset.filter;

    cards.forEach(card => {
      const show = category === "all" ||
                   card.dataset.category === category;

      card.classList.toggle("hide", !show);
    });
  });
});

/* ===== MODAL RESERVA ===== */
const modal = document.querySelector("#modal");
const modalClose = document.querySelector("#modalClose");
const modalCar = document.querySelector("#modalCar");
const modalPrice = document.querySelector("#modalPrice");

document.querySelectorAll(".reserve").forEach(button => {
  button.addEventListener("click", () => {
    modalCar.textContent = button.dataset.car;
    modalPrice.textContent = button.dataset.price;
    modal.classList.add("show");
    document.body.style.overflow = "hidden";
  });
});

function closeModal(){
  modal.classList.remove("show");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", e => {
  if(e.target === modal) closeModal();
});

document.addEventListener("keydown", e => {
  if(e.key === "Escape") closeModal();
});

/* ===== FORMULARIOS ===== */
document.querySelector("#contactForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("¡Solicitud enviada! Gracias por contactar con AutoRent.");
  e.target.reset();
});

document.querySelector("#reserveForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("¡Solicitud de reserva enviada!");
  e.target.reset();
  closeModal();
});

/* ===== BOTÓN VOLVER ARRIBA ===== */
const topBtn = document.querySelector("#topBtn");

window.addEventListener("scroll", () => {
  topBtn.classList.toggle("show", window.scrollY > 500);
});

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top:0,
    behavior:"smooth"
  });
});

/* ===== AÑO AUTOMÁTICO ===== */
document.querySelector("#year").textContent = new Date().getFullYear();





