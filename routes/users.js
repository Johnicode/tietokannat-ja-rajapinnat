var express = require('express');
var router = express.Router();

// 5. Middleware-funktio (ajetaan ennen jokaista tämän tiedoston reittiä)
router.use(function (req, res, next) {
    console.log('Middleware kutsuttu! Pyyntö:', req.method, req.originalUrl);
    next(); // päästää pyynnön etenemään seuraavalle reitille
});

// 1. GET-metodi
router.get('/example', function (req, res) {
    res.send('Tämä on esimerkki GET-metodista');
    console.log('GET /users/example kutsuttu');
});

// 2. GET-metodi yhdellä parametrilla
router.get('/example/:name', function (req, res) {
    res.send('Hei ' + req.params.name);
    console.log('GET yhdellä parametrilla:', req.params.name);
});

// 3. GET-metodi kahdella parametrilla
router.get('/example2/:fname/:lname', function (req, res) {
    res.send('Hei ' + req.params.fname + ' ' + req.params.lname);
    console.log('GET kahdella parametrilla:', req.params.fname, req.params.lname);
});

// 4. POST-metodi
router.post('/', function (req, res) {
    res.send(req.body);
    console.log('POST-pyynnön body:', req.body);
});

module.exports = router;