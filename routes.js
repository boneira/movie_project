const express = require('express')
const routes = express.Router()

const indexControlller = require('./frontend/controllers/indexController')

//

routes.get('/', indexControlller.index)


module.exports = routes