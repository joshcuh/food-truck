//load the items and events
//get all the events from the database
async function loadEvents() {
    const repsponse = await fetch('/api/v1/events');
    const data = await repsponse.json();
    const eventList = document.getElementById('events');

    for(let event of data.events) {
        const li = document.createElement('li');
        const link = document.createElement('a');
        link.href = '/event/' + event._id;
        link.textContent = event.name + ' - ' + event.date;
        li.appendChild(link);
        eventList.appendChild(li);
    }
}

if (document.getElementById('events')) {
    loadEvents();
}

//gets the selecetgd event using its ID
async function loadEventDetails() {
    const eventId = window.location.pathname.split('/')[2];
    const response = await fetch('/api/v1/events/' + eventId);
    const event = await response.json();

    const eventDetails = document.getElementById('eventDetails');

    //Diplaying the selected events info
    const name = document.createElement('h2');
    name.textContent = event.name;
    
    const location = document.createElement('p');
    location.textContent = 'Location: ' + event.location;

    const date = document.createElement('p');
    date.textContent = 'Date: ' + event.date;

    const time = document.createElement('p');
    time.textContent = 'Time: ' + event.time;

    eventDetails.appendChild(name);
    eventDetails.appendChild(location);
    eventDetails.appendChild(date);
    eventDetails.appendChild(time);
}
if(document.getElementById('eventDetails')) {
    loadEventDetails();
}

//Handle add evenbt form
const eventForm = document.getElementById('eventForm');
if(eventForm) {
    eventForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
    const name = document.getElementById('eventName').value;
    const location = document.getElementById('eventLocation').value;
    const date = document.getElementById('eventDate').value;
    const time = document.getElementById('eventTime').value;
    
    //sends the new events to the api
    const resposne = await fetch('/api/v1/events', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, location, date, time })
    });
    if (resposne.ok) {
        alert('Event added successfully!');
        eventForm.reset();
    } else {
        alert('Failed to add event. Please try again.');
     }
    });
}

//loading the menu for the homepage
async function loadMenu() {
    const menu = document.getElementById('menu');
    const response = await fetch('/api/v1/menu');

    if(!response.ok) {
        menu.textContent = 'Menu unavailable';
        return;
    }
    const data = await response.json();
    console.log(data);
}
if (document.getElementById('menu')) {
    loadMenu();
}

// load menu on main page and setting each item clickable to open on menu/id
async function loadMenu() {
    const response = await fetch('/api/v1/menu')
    const menu = await response.json()
    const menuList = document.getElementById('menu-list')

    menuList.innerHTML = menu.map(menu => 
        `<a href="/menu/${menu.id}" class="menu-link" style="text-decoration: none; color: inherit; display: block;">
        <div class="item">
            ${menu.image ? `<img src="${menu.image}" alt="${menu.name}">` : ''}
            <h3>${menu.name}</h3>
            ${menu.description ? `<p>${menu.description}</p>` : ''}
            ${menu.price ? `$${Number(menu.price).toFixed(2)}` : ''}
        </div>
      </a>`).join('')
}

loadMenu();

// Load the selected menu item details
async function loadMenuDetails() {
    const menuId = window.location.pathname.split('/')[2];
    const response = await fetch ('/api/v1/menu/' + menuId)
    const menu  = await response.json()
    const menuDetails = document.getElementById('menu-details')

    // Safely unwrap the item object
    const item = menu.item || menu.menuItem || menu.data || menu

    menuDetails.innerHTML = `
        <div class="item">
            ${item.image ? `<img src="${item.image}" alt="${item.name}">` : ''}
            <h2>${item.name}</h2>
            <p>${item.description || ''}</p>
            <p>Price: $${Number(item.price).toFixed(2)}</p>
        </div>`
}

loadMenuDetails();

const menuForm = document.getElementById('menuForm')
const menuStatus = document.getElementById('menu-status')

if (menuForm) {
    menuForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        const name = document.getElementById('menuName').value
        const description = document.getElementById('menuDescription').value
        const price = document.getElementById('menuPrice').value
        const image = document.getElementById('menuImage').value

        // Sends the new menu item to the API
        const response = await fetch('/api/v1/menu', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, description, price, image })
        });

        if (response.ok) {
            menuStatus.textContent = 'Menu item added successfully!'
            menuStatus.className = 'status success'
            menuForm.reset()
        } else {
            menuStatus.textContent = 'Failed to add menu item. Please try again.'
            menuStatus.className = 'status error'
        } 
    });
}