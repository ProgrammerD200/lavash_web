// Menu data
const menu = [
  { name: "Classic Sheet", desc: "The original — paper-thin, blistered, foldable.", price: "$4", tag: "Bestseller" },
  { name: "Whole Wheat", desc: "Stone-milled wheat with a deeper, nuttier crumb.", price: "$5", tag: "New" },
  { name: "Herb & Sea Salt", desc: "Folded with thyme, oregano, flaked salt.", price: "$6", tag: "" },
  { name: "Lavash Wrap", desc: "Stuffed with feta, fresh herbs, sumac onions.", price: "$9", tag: "" },
  { name: "Cheese Boreg", desc: "Layered with three cheeses, oven-crisped.", price: "$8", tag: "" },
  { name: "Family Bundle", desc: "Six sheets, herb butter, walnut spread.", price: "$28", tag: "Gift" },
];

const grid = document.getElementById("menuGrid");
if (grid) {
  grid.innerHTML = menu.map(item => `
    <article class="card">
      <div class="card-head">
        <h3 class="card-title">${item.name}</h3>
        ${item.tag ? `<span class="tag">${item.tag}</span>` : ""}
      </div>
      <p class="card-desc">${item.desc}</p>
      <div class="card-foot">
        <span class="price">${item.price}</span>
        <button class="add" type="button" data-name="${item.name}">Add →</button>
      </div>
    </article>
  `).join("");

  grid.addEventListener("click", e => {
    const btn = e.target.closest(".add");
    if (btn) alert(`${btn.dataset.name} added to your basket.`);
  });
}

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add("in-view");
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".section h2, .card, .hero-stat").forEach(el => io.observe(el));
