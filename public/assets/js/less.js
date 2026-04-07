document.querySelector('#less2').addEventListener('click', (e)=>{
    less2()
    async function less2(){
        try{
            const less2 = await axios.get('/less2', {
                params: {rating: 2}
            })
            renderize(less2.data)
    
        }catch (e){
            console.log(e)
        }

    }
})


function renderize(value) {
    if (!Array.isArray(value)) {
        movies.innerHTML = '<p>Erro ao buscar. Tente de novo.</p>'
        return
    }
    if (value.length === 0) {
        movies.innerHTML = '<p>No movie was found!</p>'
        return
    }

    movies.innerHTML = value
        .map(
            (movie) => `
        <div class="movie-cards"><div class="image-movie"></div>
        <div class="comment-movie">
            <span class="name">${movie.name}</span>
            <span class="rating">${movie.rating}</span>
            <span class="review">${movie.review || ''}</span>
        </div>
        </div>`
        )
        .join('')
}
