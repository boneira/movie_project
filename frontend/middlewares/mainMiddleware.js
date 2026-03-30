exports.globalMiddleware = (req, res, next) => {
    res.locals.errors = req.flash('errors')
    res.locals.success = req.flash('success')
    res.locals.user = this.user
    
    next()
}



exports.loginRequired = (req, res, next) => {

}