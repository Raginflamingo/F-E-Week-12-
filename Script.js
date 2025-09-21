const apiUrl = 'http://localhost:3000/horses';

// Fetch and display horses
async function getHorses() {
    const response = await fetch(apiUrl);
    const horses = await response.json();

    const horseList = document.getElementById('horse-list');
    horseList.innerHTML = ''; // Clear the list

    horses.forEach((horse, index) => {
        const listItem = document.createElement('li');
        listItem.className = 'list-group-item d-flex justify-content-between align-items-center';
        listItem.innerHTML = `
            <span>${horse.name} - ${horse.owner} (${horse.location}) - $${horse.price}</span>
            <button class="btn btn-danger btn-sm" onclick="deleteHorse(${horse.id})">Delete</button>
        `;
        horseList.appendChild(listItem);
    });
}

// Add a new horse
document.getElementById('horse-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('horse-name').value;
    const owner = document.getElementById('horse-owner').value;
    const location = document.getElementById('horse-location').value;
    const price = document.getElementById('horse-price').value;

    await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, owner, location, price })
    });

    document.getElementById('horse-form').reset();
    getHorses(); // Refresh the list
});

// Delete a horse
async function deleteHorse(id) {
    await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
    getHorses();
}


getHorses();
