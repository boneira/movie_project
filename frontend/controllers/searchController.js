const mongoose = require('mongoose')
require('../models/indexModel')

function escapeRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

exports.search = async (req, res) => {
    const name = (req.query.name || '').trim() // Pega o name da requisição e 

    try {
        
        const Movie = mongoose.model('movies')
        let resultados
        if (!name) {
            resultados = await Movie.find().sort({ name: 1 })
        } else {
            resultados = await Movie.find({
                name: { $regex: escapeRegex(name), $options: 'i' }
            })
                .sort({ name: 1 })
                .limit(20)
        }

        res.json(resultados)
    } catch (err) {
        res.status(500).json({ erro: 'Erro ao buscar' })
    }
}
