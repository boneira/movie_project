const mongoose = require('mongoose')
const bcryptjs = require('bcryptjs')

const UserSchema = new mongoose.Schema({
    username: {type: String, required: true},
    password: {type: String, required: true},
})

const UserModel = mongoose.model('user', UserSchema)

class User {
    constructor(body){
        this.body = body 
        this.errors = []
        this.user = null
    }

    async createUser(){
        this.cleanUp()

        const salt = bcryptjs.genSaltSync()
        this.body.password = bcryptjs.hashSync(this.body.password, salt)

        this.body = await UserModel.create(this.body)
    }

    async findUser(){
        const user = UserModel.find()
        return user
    }


    

    cleanUp(){
        for(const key in this.body){
            if(typeof this.body[key] !== 'string'){
                this.body[key] = ''
            }
        }

        this.body = {
            username: this.body.username,
            password: this.body.password
        }
    }
}

module.exports = User