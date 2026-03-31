exports.globalMiddleware = (req, res, next) => {
    res.locals.errors = req.flash('errors')
    res.locals.success = req.flash('success')
    res.locals.user = this.user
    
    next()
}



exports.checkCsrfError = (req, res, next, err) => {
    if(err){
        return res.render('error404')
    }
    next()
}

exports.csrfMiddleware = (req, res, next) =>{
    res.locals.csrfToken = req.csrfToken()
    next()
}

exports.loginRequired = (req, res, next) => {
    if(!req.session.user) {
      req.flash('errors', 'Você precisa fazer login')
      req.session.save(()=> res.redirect('/')) // O save() salva na sessão o flash antes de redirecionar 
      return // Se o o usuario não estiver logado não passa para o próximo (next()) middleware
    };
    next();
  }