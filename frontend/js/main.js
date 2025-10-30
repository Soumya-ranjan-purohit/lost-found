async function fetchLostItems() {
  try {
    const res = await fetch("http://localhost:8000/api/v1/lost");
    const data = await res.json();

    const container = document.getElementById("lostItems");
    container.innerHTML = "";

    data.forEach(item => {
      container.innerHTML += `
        <div class="item-card">
          <img src="${item.lostItemImage}" alt="${item.itemName}">
          <h3>${item.itemName}</h3>
          <p>${item.description || "No description provided"}</p>
          <p><strong>Location:</strong> ${item.location}</p>
          <p><strong>Contact:</strong> ${item.contact}</p>
        </div>
      `;
    });
  } catch (err) {
    console.error("Error fetching lost items:", err);
  }
}

async function fetchFoundItems() {
  try {
    const res = await fetch("http://localhost:8000/api/v1/found");
    const data = await res.json();

    const container = document.getElementById("foundItems");
    container.innerHTML = "";

    data.forEach(item => {
      container.innerHTML += `
        <div class="item-card">
          <img src="${item.foundItemImage}" alt="${item.itemName}">
          <h3>${item.itemName}</h3>
          <p>${item.description || "No description provided"}</p>
          <p><strong>Location:</strong> ${item.location}</p>
          <p><strong>Contact:</strong> ${item.contact}</p>
        </div>
      `;
    });
  } catch (err) {
    console.error("Error fetching found items:", err);
  }
}

window.onload = () => {
  fetchLostItems();
  fetchFoundItems();
};
