const searchBar = document.querySelector('#search')
const movies = document.querySelector('.movies')

let timeout = null

if (searchBar && movies) {
    searchBar.addEventListener('input', () => {
        // Debouncing
        clearTimeout(timeout)
        timeout = setTimeout(() => {
            const text = searchBar.value.trim()
            search(text) // a cada 300ms faz a busca com o texto no banco de dados
        }, 300)
    })
} else {
    console.warn('search: #search ou .movies não encontrado no DOM')
}

async function search(text) {
    try {
        const response = await axios.get('/search', { params: { name: text } })
        renderize(response.data)
    } catch (e) {
        console.error(e)
        movies.innerHTML = '<p>Erro ao buscar. Tente de novo.</p>'
    }
}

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
