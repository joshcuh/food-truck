//For the express server, connects to the mongodb.

const express = require('express');
const {MongoClient, ObjectId } = require('mongodb');
const app = express();
app.use(express.json());
app.use(express.static('public'));

process.loadEnvFile(); //for the env file
const client = new MongoClient(process.env.MONGODB_URI);
const events = client.db('food-truck').collection('events');

// set const menuItems to json with menu items 
const menuItems = require('./data/menu_items.json')

app.get('/', (req, res) => { // line loads the express
  res.sendFile(__dirname + '/public/index.htm'); 
});
app.get('/event/:eventId', (req, res) => {
  res.sendFile(__dirname + '/public/event.htm');
})

// frontend page routes (htm) for menu
app.get('/menu', (request, response) => {
response.sendFile(__dirname + '/public/menu.htm')
})
// frontend page routes (htm) for menuId of specific item
app.get('/menu/:menuId', (request, response) => {
response.sendFile(__dirname + '/public/menu.htm')
})
app.get('/api/v1/events', async (req, res) => {
  const eventsList = await events.find().toArray();
  res.json({ events: eventsList });
});

// api route for menu. send entire menu item array to site
app.get('/api/v1/menu', (request, response) => {
  response.send(menuItems);
});

// frontend page routes (htm) for admin
app.get('/admin', (req, res) => {
  res.sendFile(__dirname + '/public/admin.htm');
});

//Finds one event using the ID in the url
app.get('/api/v1/events/:id', async (req, res) => {
  const id = req.params.id;
  if(!ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid event ID' }); //checks the format of the id and returns an error if it is not valid
  }
  const event = await events.findOne({ _id: new ObjectId(id) });
  if (!event) {
    return res.status(404).json({ error: 'Event not found' });
  }
  res.json(event);
});

//adding a new food truck stop to the schedule
app.post('/api/v1/events', async (req, res) => {
 const body = req.body || {};
 const name = body.name;
 const location = body.location;
 const date = body.date;
 const time = body.time;

 if(!name || !location || !date || !time) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const newEvent = { name, location, date, time };
  const result = await events.insertOne(newEvent);

  res.status(201).json({ message: 'Event created', eventId: result.insertedId });
});

//load menu for specific item using the ID. returns the item if found or an error if not. 
app.get('/api/v1/menu/:id', async (request, response) => {
    const { id } = request.params
    const found = menuItems.find(p => p.id.toString() === id)
    if (found) return response.send(found)
    else response.send({ error: { message: `Could not find menu item with id: ${id}` }})
})

//add a new menu item to the menu. generates new id based on current length of the array. pulls name, desc, price, and image from request body. pushes new objects into menuItems array and returns it (only in memory).
app.post('/api/v1/menu', async (request, response) => {
  const id = menuItems.length + 1
  const { name, description, price, image } = request.body
  const newMenuItem = { id, name, description, price, image }
  menuItems.push(newMenuItem)
  response.send(newMenuItem)
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});