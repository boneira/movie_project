const Index = require('../models/indexModel')


exports.index = async function(req, res) {
    const index = new Index(req.body) // Instanciando o modelo e mandando o body para ele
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
    try {
        const index = new Index(req.body)
        const movies = await index.less2()
        res.json(movies) /* Como foi um GET de busca mandamos um json de volta */
    } catch (e) {
        res.status(500).json({ erro: 'Erro ao buscar' })
    }
}

exports.updateIndex = async (req, res) => {
    try{
        
        const index = new Index(req.body)
        const movieUpdate = await index.findMovie(req.params.id)
        res.render('indexUpdate', { movieUpdate })
    } catch(e){
        console.log(e)
    }
}

exports.update = async (req, res) => {
    try{
        const index = new Index(req.body)
        index.updateMovie(req.params.id)
        req.session.save(()=> res.redirect(`/`))
    }catch(e){
        req.session.save(()=> res.redirect('/'))
    }
}

exports.delete = async (req, res) => {
    try {
        const id = String(req.params.id || '').trim()
        if (!id) {
            req.flash('errors', 'We couldnt find your movie to be deleted!')
            return req.session.save(() => res.redirect('/'))
        }
        const index = new Index({})
        const result = await index.deleteMovie(id)
        if (result) {
            req.flash('success', 'You just deleted your movie review')
        } else {
            req.flash('errors', 'We couldnt find your movie to be deleted!')
        }
        req.session.save(() => res.redirect('/'))
    } catch (e) {
        console.log(e)
        req.flash('errors', 'Erro ao apagar o filme')
        req.session.save(() => res.redirect('/'))
    }
}
