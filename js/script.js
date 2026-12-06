// 1. The list of all products (name, category, photo)
const products = [
  { name: "Geometric Concrete Candles", category: "candles", image: "images/candles-geometric.jpg" },
  { name: "Cupcake Candle", category: "candles", image: "images/candles-cupcake.jpg" },
  { name: "Wax Sachet", category: "candles", image: "images/candles-wax-sachet.jpg" },

  { name: "Coffee Bean Resin Coaster (Amber)", category: "resin", image: "images/resin-coffee-amber.jpg" },
  { name: "Coffee Bean Resin Coaster (Clear)", category: "resin", image: "images/resin-coffee-clear.jpg" },

  { name: "Rajasthani Lady with Deer", category: "paintings", image: "images/paintings-rajasthani.jpg" },
  { name: "Colourful Lion Art", category: "paintings", image: "images/paintings-lion.jpg" },
  { name: "Bird on a Branch", category: "paintings", image: "images/paintings-blue-bird.jpg" },
  { name: "Madhubani Art", category: "paintings", image: "images/paintings-madhubani.jpg" },
  { name: "Flowers in a Vase", category: "paintings", image: "images/paintings-flowers.jpg" },
  { name: "Snow House Watercolour", category: "paintings", image: "images/paintings-snow-house.jpg" },
  { name: "Orchid Watercolour", category: "paintings", image: "images/paintings-orchid.jpg" },
  { name: "Boat on Water", category: "paintings", image: "images/paintings-boat.jpg" },
  { name: "Bird in Its Nest", category: "paintings", image: "images/paintings-bird-nest.jpg" },

  { name: "Pink Roses Texture Art", category: "texture", image: "images/texture-pink-roses.jpg" },
  { name: "Ocean Waves Texture Art", category: "texture", image: "images/texture-ocean.jpg" },
  { name: "Gold Burst Texture Art", category: "texture", image: "images/texture-gold-burst.jpg" },
  { name: "Sunflower Texture Art", category: "texture", image: "images/texture-sunflower.jpg" },
  { name: "Blue Waves Mini Canvases", category: "texture", image: "images/texture-blue-tiles.jpg" },
  { name: "Peach Floral Texture Art", category: "texture", image: "images/texture-peach-flowers.jpg" },

  { name: "White Beaded Jewellery Organizer", category: "organizers", image: "images/organizers-white-tray.jpg" },
  { name: "Green Beaded Organizer", category: "organizers", image: "images/organizers-green-tray.jpg" },
  { name: "Marble Concrete Coasters", category: "organizers", image: "images/organizers-marble-coasters.jpg" },
  { name: "Geometric Concrete Pots", category: "organizers", image: "images/organizers-geometric-pots.jpg" }
];

// 2. Find the elements on the page
const grid = document.getElementById("product-grid");
const buttons = document.querySelectorAll(".filter-btn");
const instagramLink = "https://ig.me/m/gemini_haul";

// 3. Build the product cards for a chosen category
function showProducts(category) {
  grid.innerHTML = "";

  const filtered = products.filter(function (p) {
    return category === "all" || p.category === category;
  });

  filtered.forEach(function (p) {
    const card = document.createElement("article");
    card.className = "product";
    card.innerHTML =
      '<img src="' + p.image + '" alt="' + p.name + '" loading="lazy">' +
      '<div class="product-info">' +
        '<h3>' + p.name + '</h3>' +
        '<a href="' + instagramLink + '" target="_blank" rel="noopener" class="btn btn-primary btn-small">Message for Price</a>' +
      '</div>';
    grid.appendChild(card);
  });
}

// 4. When a filter button is clicked, highlight it and show that category
buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    buttons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");
    showProducts(button.dataset.category);
  });
});

// 5. Show everything when the page first loads
showProducts("all");// ===== CUSTOM ORDER FORM =====
const productSelect = document.getElementById("product");
const scentBox = document.getElementById("scent-box");
const orderForm = document.getElementById("order-form");
const formStatus = document.getElementById("form-status");

// Show the scent box only when "Candles" is chosen
productSelect.addEventListener("change", function () {
  if (productSelect.value === "Candles") {
    scentBox.classList.remove("hidden");
  } else {
    scentBox.classList.add("hidden");
  }
});
// Build the order message and help the customer send it on Instagram
const messagePreview = document.getElementById("message-preview");

orderForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const data = new FormData(orderForm);

  // 1. Write the message line by line
  let message = "Hi Gemini Haul! I'd like to place a custom order.\n\n";
  message += "Name: " + data.get("name") + "\n";
  message += "Phone: " + data.get("phone") + "\n";
  if (data.get("instagram")) message += "Instagram: " + data.get("instagram") + "\n";
  message += "Product: " + data.get("product") + "\n";
  if (data.get("colour")) message += "Colour: " + data.get("colour") + "\n";
  if (data.get("scent")) message += "Scent: " + data.get("scent") + "\n";
  message += "Delivery city: " + data.get("city") + "\n";
  if (data.get("details")) message += "Details: " + data.get("details") + "\n";

  // 2. Show the message on the page
  messagePreview.textContent = message;
  messagePreview.classList.remove("hidden");

  // 3. Try to copy it, then tell the customer what to do next
  const nextStep =
    ' Now <a href="' + instagramLink + '" target="_blank" rel="noopener">open our Instagram chat</a>' +
    " and paste it.";

  navigator.clipboard.writeText(message).then(function () {
    formStatus.innerHTML = "Your message is copied!" + nextStep;
  }).catch(function () {
    formStatus.innerHTML = "Copy the message below." + nextStep;
  });
});
