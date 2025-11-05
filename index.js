require('dotenv').config();
require('express-async-errors');
const { PORT } = require('./util/config');
const { connectToDatabase } = require('./util/database')
const express = require('express');
const { errorHandler, unknownEndpoint } = require('./util/middleware')

const app = express();
app.use(express.json());

const blogRouter = require('./controllers/blogs');
const userRouter = require('./controllers/users')
const loginRouter = require('./controllers/login')
const authorRouter = require('./controllers/authors')
const readingRouter = require('./controllers/readinglists')
const logoutRouter = require('./controllers/logout')
app.use('/api/blogs', blogRouter);
app.use('/api/users', userRouter)
app.use('/api/login', loginRouter)
app.use('/api/authors', authorRouter)
app.use('/api/readinglists', readingRouter)
app.use('/api/logout', logoutRouter)

app.use(unknownEndpoint)
app.use(errorHandler)

const start = async () => {
  await connectToDatabase()
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}

start()