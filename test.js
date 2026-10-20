const index = ['']
console.log(index[0].length)

const list = 'henrique'
console.log(list.split(''))
for (let i of list){
    console.log(i)
}

const newSet = new Set([11,11,54,21,31,1, 2, 3,3])
console.log(newSet)
for (const i of newSet){
    console.log(i)
}
const newDict = {name: 'henrique', age: 23, height: 172}
console.log(newDict)
for (const [key, value] of Object.entries(newDict)){
    console.log(key, value)
}   

for(let i = 0; i < 10; i++){
    console.log(i)
}

const axios = require('axios')
async function githubApi() {
    const response = await axios({
        method: 'GET',
        url: 'https://api.github.com/users/github',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    console.log(response.data)
} 


async function githubApiAnother() {
    axios.get('https://api.github.com/users/github').then(response => console.log(response.data))
} 


async function githubApiFetch() {
    fetch('https://api.github.com/users/github').then(data => data.json()).then(data => console.log(data))
}

githubApiFetch()

fetch('https://aaapis.com/api/v1/info/country/', {
    method: 'POST',
    headers:{
        'Authorization': 'Token 4c216b5cb2ed19efa6a733d5a94d17c8142d7331',
        'Content-Type': 'application/json'

    },
    body: JSON.stringify({
        country: 'brazil'
    })
}).then(data => data.json()).then(data => console.log(data))

// 

const path = require('path')
const fs = require('fs').promises

const dir = path.resolve(__dirname, 'hello.js')
console.log(dir)

const data = 'console.log("hello world")'
fs.writeFile(dir, data, {flag: 'w'})

