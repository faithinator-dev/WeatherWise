const express = require('express');
const axios = require('axios');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const port = process.env.PORT || 3003;
const API_KEY = process.env.OPENWEATHER_API_KEY;

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.get('/', async (req, res) => {
    res.render('index', { weather: null, error: null });
});

app.post('/weather', async (req, res) => {
    const city = req.body.city;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

    try {
        const response = await axios.get(url);
        const weather = {
            city: response.data.name,
            temp: Math.round(response.data.main.temp),
            description: response.data.weather[0].description,
            icon: response.data.weather[0].icon,
            humidity: response.data.main.humidity,
            wind: response.data.wind.speed,
            country: response.data.sys.country
        };
        res.render('index', { weather, error: null });
    } catch (error) {
        res.render('index', { weather: null, error: 'City not found, please try again.' });
    }
});

app.listen(port, () => {
    console.log(`WeatherWise running at http://localhost:${port}`);
});