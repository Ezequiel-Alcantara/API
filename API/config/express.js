const express = require ('express');
const bodyparser = require('body-parser');
const config = require('config');
const bodyParser = require('body-parser');

module.exports = () => {
    const app = express();
    
    app.set('port', process.env.PORT || config.get('server.port'));
    app.use(bodyParser.json());
    require('../routes/vendas') (app);

    return app;
};