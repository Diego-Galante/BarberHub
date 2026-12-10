const express = require('express');
const logger = require('morgan');


const usersRouter = require('./routes/users');
const healthRouter = require('./routes/health')
const app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));



app.use('/users', usersRouter);
app.use('/health', healthRouter)

module.exports = app;
