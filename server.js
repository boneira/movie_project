require('dotenv').config()


const express = require('express')
const app = express()
const path = require('path')
const routes = require('./routes')

const session = require('express-session')
const { MongoStore } = require('connect-mongo')

const flash = require('connect-flash')


const helmet = require('helmet')
const csrf = require('csurf')

const mongoose = require('mongoose')

app.set('views', path.resolve(__dirname, 'frontend', 'views'))
app.set('view engine', 'ejs')

mongoose.connect(process.env.CONNECTIONSTRING)
.then(()=>{
    console.log('Conectado')
    app.emit('Pronto')
}).catch(e => console.log(e))

const sessionOptions = session({
    secret: 'djasjdsadasdas',
    store: MongoStore.create({ mongoUrl: process.env.CONNECTIONSTRING, disableTouch: true }),
    saveUninitialized: false,
    resave: false,
    ttl: 14 * 24 * 60 * 60

})

app.use(sessionOptions)
app.use(flash())
app.use(helmet())
app.use(csrf())


app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(express.static(path.resolve(__dirname, 'public', 'assets')))

app.use(routes)

app.on('Pronto', ()=>{
    app.listen(3000, ()=>{
        console.log('http://localhost:3000')
    })
})