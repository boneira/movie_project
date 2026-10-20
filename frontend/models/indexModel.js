const mongoose = require('mongoose')

const SchemaModel = mongoose.Schema({
    name: { type: String, required: true },
    rating: { type: Number, required: true },
    review: { type: String, required: false, default: '' }
})

SchemaModel.index({ name: 'text', rating: 'number', review: 'text' });


const IndexModel = mongoose.model('movies', SchemaModel)

class Index {
    constructor(body){
        this.errors = []
        this.body = body
        this.user = null
    }

    /*async findMoviesByName(movieName){
        const movie = await IndexModel.find({name: {$regex: q, $options: 'i'}})

        return movie
    }*/

    async deleteMovie(id){
        const movie = await IndexModel.findByIdAndDelete({_id: id})
        return movie}

    async updateMovie(id){
        this.cleanUp()
        if(this.errors.length > 0) return
        this.body = await IndexModel.findByIdAndUpdate(id, this.body, {new: true}) 
    }

    async findMovie(id){
        const movie = await IndexModel.findOne({_id: id})
        return movie
    }

    async findMovies(){
        const movies = await IndexModel.find()
        return movies
    }

    async createReview(){
        if(this.errors.length > 0) return
        await this.typeValidator()
        if(this.errors.length > 0) return

        const nameTrim = this.body.name.trim()
        const findName = await IndexModel.findOne({name: nameTrim})
        if (findName){
            this.errors.push('This movie review already exists!')
            return
        } 

        try {
            this.body = await IndexModel.create(this.body)
        } catch (e) {
            this.errors.push(e.message || 'Erro ao salvar no banco de dados.')
        }
    }

    

    async typeValidator(){

        this.cleanUp()

        const rating = Number(this.body.rating)

        if(this.body.name.length === 0) this.errors.push('Digite um nome válido')

        if(Number.isNaN(rating)) this.errors.push('O rating precisa ser em dígitos')
        if(rating > 5 || rating < 0) this.errors.push('O rating precisa ser entre 0 e 5')
        if(this.errors.length === 0) this.body.rating = rating
        
        
        
        }

        async less2(){
            const less2 = await IndexModel.find({rating: {$lte: 2}})
            return less2
        }
    

    cleanUp(){
        
        for (const key in this.body){ 
        // Para cada parametro no body
        if (typeof this.body[key] !== 'string'){
          this.body[key] = ''
        }
        // Se o tipo for diferente de string, coloque uma string vazia nesse parametro
      } 
      this.body = {
        name: this.body.name,
        rating: this.body.rating,
        review: this.body.review
      }
    }
    
    
}

module.exports = Index

/*
<!-- <% if(user) {%>
            <li><a href="">Sair</a></li>
            <% } else { %>
            <li><a href="">Entrar</a></li>
            <% } %> -->
*/