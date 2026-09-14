const User = require('../models/UserModel')

exports.loginIndex = (req, res) => {
    res.render('login')
}

exports.login = async (req, res) => {
    const user = new User(req.body)
    await user.createUser()
    res.render('login')
}

exports.userController = (req, res) =>{
    
}