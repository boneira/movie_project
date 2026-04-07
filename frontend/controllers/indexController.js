const Index = require('../models/indexModel')


exports.index = async function(req, res) {
    const index = new Index(req.body)
    const movies = await index.findMovies()
    res.render('index', { movies })
}

exports.add = async function(req, res){
    const index = new Index(req.body)
    await index.createReview()

    if(index.errors.length > 0){
        req.flash('errors', index.errors)
        req.session.save(function(){
            return res.redirect('/')
      })
      return
    }

    req.flash('success', 'You just posted your review!')
    req.session.save(()=>{
        res.redirect('/')
        return
    })

}

exports.less2 = async (req, res) => {
    
}