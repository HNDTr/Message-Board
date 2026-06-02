const express = require('express');
const app = express();
const path = require('node:path');

// Routers
const indexRouter = require('./routes/index');

// Template engine
app.set('views', path.join(__dirname, "views"))
app.set('view engine', 'ejs')

// Asset files
const assetsPath = path.join(__dirname, "public")
app.use(express.static(assetsPath))

// SETUP 
app.use(express.urlencoded({extended: true}))

app.use('/', indexRouter);




const PORT = 3000;
app.listen(PORT, (error) => {
    if (error) {
        throw error
    }
    console.log(`Message board server started - listening on port ${PORT}`)
})