const express = require('express');
const app = express();
app.set('view engine', 'ejs'); // Set EJS as the template engine
app.set('views', './views');

app.get('/', (req, res) => {
    res.render('index', { title: 'Home Page', user: 'Mohamed' });
});
