const express = require('express');
const logger = require('morgan');
const errorHandler = require('./middlewares/errorHandler')


const usersRouter = require('./routes/users');
const healthRouter = require('./routes/health')
const app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));



app.use('/users', usersRouter);
app.use('/health', healthRouter)
app.use(errorHandler)

module.exports = app;
