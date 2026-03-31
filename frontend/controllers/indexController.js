const Index = require('../models/indexModel')

exports.index = (req, res) => {
    return res.render('index')
}

exports.add = (req, res) => {
    return 'hello'
}