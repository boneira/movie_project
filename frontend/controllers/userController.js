const User = require('../models/UserModel')

exports.loginIndex = (req, res) => {
    res.render('login')
}

exports.login = async (req, res) => {
    const user = new User(req.body)
    await user.createUser()
    res.render('login')
}

exports.showUsers = async (req, res) => {
    const user = new User({})
    const userValue = await user.findUser()
    res.render('dashboardAdmin', { userValue })
    
}