const express = require('express');
const logger = require('morgan');
const errorHandler = require('./middlewares/errorHandler')
const notFound = require('./middlewares/notFound')


const healthRouter = require('./routes/health')
const authRouter = require('./routes/auth')
const app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));



app.use('/health', healthRouter)
app.use('/auth', authRouter)
app.use(notFound)
app.use(errorHandler)

module.exports = app;
