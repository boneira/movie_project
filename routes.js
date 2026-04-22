const express = require('express')
const routes = express.Router()

const indexControlller = require('./frontend/controllers/indexController')
const searchControlller = require('./frontend/controllers/searchController')
const { loginRequired } = require('./frontend/middlewares/mainMiddleware')
//

routes.get('/', indexControlller.index)
routes.post('/movies/add', indexControlller.add)
routes.get('/less2', indexControlller.less2)
routes.get('/update/index/:id', indexControlller.updateIndex)
routes.post('/update/:id', indexControlller.update)
routes.get('/delete/:id', indexControlller.delete)


routes.get('/search', searchControlller.search)

module.exports = routes