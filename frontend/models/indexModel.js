const mongoose = require('mongoose')

const SchemaModel = mongoose.Schema({
    name: {type: String, require: true},
    rating: {type: Number, require: true},
    review: {type: String, require: false, default: ''}
})

const IndexModel = mongoose.model('movies', SchemaModel)

class Index {
    constructor(body){
        this.errors = []
        this.body = body
        this.user = null
    }

    async createReview(){
        if(this.errors.length > 0) return
        this.typeValidator()
        if(this.errors.length > 0) return
        
        this.body = await IndexModel.create(this.body)

    }

    async typeValidator(){
        this.cleanUp()
        if(this.body.name.length < 1) this.errors.push('Digite um nome válido')
        if(typeof this.body.rating !== 'number') this.errors.push('O rating precisa ser em dígitos')
        if(this.body.rating > 5 || this.body.rating < 0) this.errors.push('O rating precisa ser entre 0 e 5')
    

        }

    

    cleanUp(){
        for(value in this.body){
            if(typeof this.body[value] !== 'string'){
                this.body[value] = ''
            }
        }

        this.body = {
            name: this.name,
            rating: this.rating,
            review: this.review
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