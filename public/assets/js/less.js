const btnLess2 = document.querySelector('#less2')
const moviesLess = document.querySelector('.movies')

if (btnLess2 && moviesLess) {
    btnLess2.addEventListener('click', async () => {
        try {
            const response = await fetch('/less2')
            if (!response.ok) throw new Error(String(response.status))
            const data = await response.json()
            renderize(data)
        } catch (e) {
            console.error(e)
            moviesLess.innerHTML = '<p>Erro ao buscar. Tente de novo.</p>'
        }
    })
}


function renderize(value) {
    if (!Array.isArray(value)) {
        moviesLess.innerHTML = '<p>Erro ao buscar. Tente de novo.</p>'
        return
    }
    if (value.length === 0) {
        moviesLess.innerHTML = '<p>No movie was found!</p>'
        return
    }

    moviesLess.innerHTML = value
        .map(
            (movie) => `
        <div class="movie-cards"><div class="image-movie"></div>
        <div class="comment-movie">
            <span class="name">${movie.name}</span>
            <span class="rating">${movie.rating}</span>
            <span class="review">${movie.review || ''}</span>
            <span class="delete-movie"><a href="/delete/${encodeURIComponent(movie._id)}" aria-label="Apagar filme"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg></a></span>
        </div>
        </div>`
        )
        .join('')
}
