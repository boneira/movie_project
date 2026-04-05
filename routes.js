const express = require('express')
const routes = express.Router()

const indexControlller = require('./frontend/controllers/indexController')
const { loginRequired } = require('./frontend/middlewares/mainMiddleware')
//

routes.get('/', indexControlller.index)
routes.post('/movies/add', indexControlller.add)
routes.get('/less2', indexControlller.add)

module.exports = routes