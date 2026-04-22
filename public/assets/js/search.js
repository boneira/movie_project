const searchBar = document.querySelector('#search')
const movies = document.querySelector('.movies')

let timeout = null

if (searchBar && movies) {
    searchBar.addEventListener('input', () => {
        clearTimeout(timeout)
        timeout = setTimeout(() => {
            const text = searchBar.value.trim()
            runSearch(text)
        }, 300)
    })
}

async function runSearch(text) {
    try {
        const params = new URLSearchParams()
        if (text) params.set('name', text)
        const qs = params.toString()
        const response = await fetch(qs ? `/search?${qs}` : '/search')
        if (!response.ok) throw new Error(String(response.status))
        const data = await response.json()
        renderize(data)
    } catch (e) {
        console.error(e)
        movies.innerHTML = '<p>Erro ao buscar. Tente de novo.</p>'
    }
}

/** Usado pelo botão Search no HTML (onclick). */
async function search(text) {
    return runSearch(typeof text === 'string' ? text : '')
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
            <span class="delete-movie"><a href="/delete/${encodeURIComponent(movie._id)}" aria-label="Apagar filme"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg></a></span>
            <a href="/update">Edit</a>
            </div>
        </div>`
        )
        .join('')
}
