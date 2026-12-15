//For the express server, connects to the mongodb.

const express = require('express');
const {MongoClient, ObjectId } = require('mongodb');
const app = express();
app.use(express.json());
app.use(express.static('public'));

process.loadEnvFile(); //for the env file
const client = new MongoClient(process.env.MONGODB_URI);
const events = client.db('food-truck').collection('events');

app.get('/', (req, res) => { // line loads the express
  res.sendFile(__dirname + '/public/index.htm'); 
});
app.get('/event/:eventId', (req, res) => {
  res.sendFile(__dirname + '/public/event.htm');
})
app.get('/api/v1/events', async (req, res) => {
  const eventsList = await events.find().toArray();
  res.json({ events: eventsList });
});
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


app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});

