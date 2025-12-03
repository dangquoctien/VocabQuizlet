const express = require('express')
const app = express()



// Enable Cross-Origin Resource Sharing for all requests (frontend-backend communication)
const cors = require('cors')
app.use(cors())

// Middleware to parse JSON bodies and URL-encoded data from client requests
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Connect to MongoDB database using Mongoose
const mongoose = require('mongoose')
const db = "mongodb+srv://tiendq:tiensake@mydbcluster.hijvxzu.mongodb.net/"

mongoose.connect(db, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('Connect DB succeed !'))
  .catch(err => console.log('Connect db failed ! ' + err))


// Import and apply vocabulary API routes
const vocabRoutes = require('./api/routes/vocabRoute')


app.use('/api', vocabRoutes)

// Start the Express server
const port = process.env.PORT || 3000
app.listen(port, () => {
  console.log("Server is running at port " + port)
})
