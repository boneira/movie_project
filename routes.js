const express = require('express')
const routes = express.Router()

const indexControlller = require('./frontend/controllers/indexController')
const userControlller = require('./frontend/controllers/userController')
const searchControlller = require('./frontend/controllers/searchController')
const { loginRequired } = require('./frontend/middlewares/mainMiddleware')

// rotas ligadas a página principal

routes.get('/', indexControlller.index)
routes.post('/movies/add', indexControlller.add)
routes.get('/less2', indexControlller.less2)
routes.get('/update/index/:id', indexControlller.updateIndex)
routes.post('/update/:id', indexControlller.update)
routes.get('/delete/:id', indexControlller.delete)

// rotas ligadas a busca de filmes
routes.get('/search', searchControlller.search)

// rotas do login

routes.get('/login', userControlller.loginIndex)
routes.post('/login', userControlller.login)

// 

routes.get('/show', userControlller.showUsers)

module.exports = routes

