const places = [
  { name: "Lac Ahémé", address: "Bopa, Mono, Benin", description: "A beautiful lake near Lokossa offering fishing, boat rides, and stunning sunsets. A major natural attraction of the Mono region.", image: "lac-aheme.webp" },
  { name: "Marché Central de Lokossa", address: "Centre-ville, Lokossa, Benin", description: "The vibrant central market of Lokossa where locals trade goods, fresh produce, fabrics, and crafts. A cultural hub of the city.", image: "marche-lokossa.webp" },
  { name: "Cathédrale Saint-Jean-Baptiste", address: "Quartier Centre, Lokossa, Benin", description: "A historic Catholic cathedral that stands as a landmark of Lokossa, reflecting the city's rich religious and colonial heritage.", image: "cathedrale-lokossa.webp" },
  { name: "Fleuve Mono", address: "Lokossa, Mono, Benin", description: "The Mono River forms the border between Benin and Togo. It offers scenic views, fishing activities, and riverside relaxation.", image: "fleuve-mono.webp" },
  { name: "Centre Artisanal de Lokossa", address: "Quartier Zongo, Lokossa, Benin", description: "A craft center where local artisans create and sell traditional Beninese handicrafts including pottery, weaving, and woodwork.", image: "artisanat-lokossa.webp" },
  { name: "Stade Municipal de Lokossa", address: "Avenue du Stade, Lokossa, Benin", description: "The main sports stadium of Lokossa, hosting football matches and community events that bring the city together.", image: "stade-lokossa.webp" },
  { name: "Hôtel Le Bénin", address: "Centre Commercial, Lokossa, Benin", description: "One of the premier hotels in Lokossa offering comfortable accommodation, a restaurant, and meeting facilities for business travelers.", image: "hotel-benin.webp" },
  { name: "École Nationale d'Agriculture", address: "Route de Dogbo, Lokossa, Benin", description: "A renowned agricultural school contributing to the development of farming expertise and food security in southern Benin.", image: "ecole-agriculture.webp" }
];

// Display place cards
function displayPlaces() {
  const grid = document.querySelector('#discover-grid');
  grid.innerHTML = '';

  places.forEach((place, index) => {
    const card = document.createElement('div');
    card.classList.add('discover-card');
    card.style.gridArea = `place${index + 1}`;
    card.innerHTML = `
      <h2>${place.name}</h2>
      <figure>
        <img src="images/${place.image}" alt="${place.name}" loading="lazy" width="300" height="200">
      </figure>
      <address>${place.address}</address>
      <p>${place.description}</p>
      <button type="button">Learn More</button>
    `;
    grid.appendChild(card);
  });
}

// localStorage visit message
function displayVisitMessage() {
  const messageBox = document.querySelector('#visit-message');
  const lastVisit = localStorage.getItem('lastVisit');
  const now = Date.now();

  let message = '';

  if (!lastVisit) {
    message = 'Welcome! Let us know if you have any questions.';
  } else {
    const diff = now - Number(lastVisit);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days < 1) {
      message = 'Back so soon! Awesome!';
    } else if (days === 1) {
      message = 'You last visited 1 day ago.';
    } else {
      message = `You last visited ${days} days ago.`;
    }
  }

  localStorage.setItem('lastVisit', now);
  messageBox.textContent = message;
}

displayPlaces();
displayVisitMessage();