import express from 'express';

const app = express();

app.use(express.json());

const PORT = 4500;

let rooms = [
    {
        id: 1,
        name: "Cozy Standard",
        type: "Standard",
        view: "City View",
        pricePerNight: 2500,
        roomsLeft: 6
    },
    {
        id: 2,
        name: "Royal Deluxe",
        type: "Deluxe",
        view: "Sea View",
        pricePerNight: 4500,
        roomsLeft: 0
    },
    {
        id: 3,
        name: "Garden Standard",
        type: "Standard",
        view: "Garden View",
        pricePerNight: 2800,
        roomsLeft: 4
    }
];


app.get('/', (req, res) => {
    res.status(200).send(`
        DIL1
        DIL2
    `);
});

app.get('/facilities', (req, res) => {
    res.send(`
        DIL3
        DIL4
        DIL5
        DIL6
    `);
});

app.get('/rooms', (req, res) => {
    res.status(200).json(rooms);
});

app.get('/rooms/available', (req, res) => {
    const availableRooms = rooms.filter(
        room => room.roomsLeft > 0
    );

    res.json(availableRooms);
});

app.get('/rooms/:id', (req, res) => {
    const id = Number(req.params.id);

    const room = rooms.find(r => r.id === id);

    if (!room) {
        return res.status(404).json({
            message: "Room not found"
        });
    }

    res.json(room);
});

app.post('/rooms', (req, res) => {
    const { id, name, type, view, pricePerNight, roomsLeft } = req.body;

    if (
        id === undefined || !name || !type || !view ||
        pricePerNight === undefined || roomsLeft === undefined ||
        typeof pricePerNight !== 'number' || pricePerNight <= 0
    ) {
        return res.status(400).json({
            message: "Invalid or missing fields"
        });
    }

    const existingRoom = rooms.find(r => r.id === id);

    if (existingRoom) {
        return res.status(409).json({
            message: "Room ID already exists"
        });
    }

    const newRoom = {
        id, name, type, view, pricePerNight, roomsLeft
    };

    rooms.push(newRoom);

    res.status(201).json({
        message: "Room added successfully",
        room: newRoom
    });
});

app.put('/rooms/:id', (req, res) => {
    const id = Number(req.params.id);

    const room = rooms.find(r => r.id === id);

    if (!room) {
        return res.status(404).json({
            message: "Room not found"
        });
    }

    const { id: ignoredId, ...updates } = req.body;

    Object.assign(room, updates);

    res.status(200).json({
        message: "Room updated successfully",
        room: room
    });
});

app.delete('/rooms/:id', (req, res) => {
    const id = Number(req.params.id);

    const index = rooms.findIndex(r => r.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Room not found"
        });
    }

    rooms.splice(index, 1);

    res.json({
        message: "Room deleted successfully"
    });
});

app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({
            message: "Invalid JSON"
        });
    }

    res.status(500).json({
        message: "Internal Server Error"
    });
});

app.listen(PORT, () => {
    console.log(`Express Server running at http://localhost:$DIL7`);
});