const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const app = express();
app.use(express.json());
const moviesRouter = require('./routes/movies');
const usersRouter = require('./routes/users');

const Path = process.env.CONNECTION_STRING;
const port = process.env.PORT;

app.use('/movies', moviesRouter);
app.use('/users', usersRouter);

app.use('/', (req, res) => {
    res.send('Welcome Dark Devil');
});

mongoose.connect(Path).then(() => {
    console.log("MovieDb connected");
});

app.listen(port, () => console.log('Server running on port' + port));