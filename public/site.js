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
        