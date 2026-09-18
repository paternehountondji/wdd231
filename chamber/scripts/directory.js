// Hamburger menu
const navButton = document.querySelector('#nav-button');
const navBar = document.querySelector('#nav-bar');

if (navButton) {
  navButton.addEventListener('click', () => {
    navButton.classList.toggle('show');
    navBar.classList.toggle('show');
  });
}

// Footer dates
document.querySelector('#currentYear').textContent = new Date().getFullYear();
document.querySelector('#lastModified').textContent = `Last Modified: ${document.lastModified}`;

// Fetch members from JSON
async function getMembers() {
  try {
    const response = await fetch('data/members.json');
    const members = await response.json();
    displayMembers(members);
  } catch (error) {
    console.error('Error fetching members:', error);
  }
}

// Display members
function displayMembers(members) {
  const container = document.querySelector('#directory-container');
  container.innerHTML = '';

  members.forEach(member => {
    const card = document.createElement('div');
    card.classList.add('member-card');

    const membershipLabel = getMembershipLabel(member.membership);

    card.innerHTML = `
      <img src="images/${member.image}" alt="${member.name}" loading="lazy" width="200" height="150">
      <div class="card-info">
        <h2>${member.name}</h2>
        <p>${member.address}</p>
        <p>${member.phone}</p>
        <p>${member.description}</p>
        <a href="${member.website}" target="_blank">Visit Website</a>
        <span class="membership-badge membership-${member.membership}">${membershipLabel}</span>
      </div>
    `;

    container.appendChild(card);
  });
}

// Membership label
function getMembershipLabel(level) {
  switch (level) {
    case 1: return 'Member';
    case 2: return 'Silver';
    case 3: return 'Gold';
    default: return 'Member';
  }
}

// Grid/List view toggle
const gridBtn = document.querySelector('#grid-view');
const listBtn = document.querySelector('#list-view');
const container = document.querySelector('#directory-container');

gridBtn.addEventListener('click', () => {
  container.classList.remove('list-view');
  container.classList.add('grid-view');
  gridBtn.classList.add('active');
  listBtn.classList.remove('active');
});

listBtn.addEventListener('click', () => {
  container.classList.remove('grid-view');
  container.classList.add('list-view');
  gridBtn.classList.remove('active');
  listBtn.classList.add('active');
});

// Load members on page load
getMembers();