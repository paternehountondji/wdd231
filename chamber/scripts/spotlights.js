async function getSpotlights() {
  try {
    const response = await fetch('data/members.json');
    const members = await response.json();

    // Filter gold and silver members
    const eligible = members.filter(member => member.membership >= 2);

    // Shuffle randomly
    const shuffled = eligible.sort(() => Math.random() - 0.5);

    // Pick 2 or 3
    const spotlights = shuffled.slice(0, 3);

    displaySpotlights(spotlights);

  } catch (error) {
    console.error('Spotlights error:', error);
  }
}

function displaySpotlights(members) {
  const container = document.querySelector('#spotlights-container');
  container.innerHTML = '';

  members.forEach(member => {
    const membershipLabel = member.membership === 3 ? 'Gold' : 'Silver';

    const card = document.createElement('div');
    card.classList.add('spotlight-card');
    card.innerHTML = `
      <img src="images/${member.image}" alt="${member.name} logo" loading="lazy" width="150" height="100">
      <h3>${member.name}</h3>
      <p>${member.phone}</p>
      <p>${member.address}</p>
      <a href="${member.website}" target="_blank">Visit Website</a>
      <span class="membership-badge membership-${member.membership}">${membershipLabel}</span>
    `;
    container.appendChild(card);
  });
}

getSpotlights();