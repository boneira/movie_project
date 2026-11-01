const username = document.querySelector('#username')
const password = document.querySelector('#password')

document.querySelector('#btn-show').addEventListener('click', (e)=>{
    e.preventDefault()
    fetch('/show')
})