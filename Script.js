// 1) Promise example with setTimeout
function myPromiseFunc() {
    return new Promise(function(resolve, reject) {
        setTimeout(() => {
            resolve("promise is done")
        }, 2000)
    })
}

console.log("script.js loaded!")  // check if JS is loading
console.log("before promise")
myPromiseFunc().then(function(result) {
    console.log(result)
})
console.log("after promise") // runs first because async

// 2) Async function to fetch cat breeds
async function fetchCatBreeds() {
    try {
        let response = await fetch("https://catfact.ninja/breeds")
        let data = await response.json()
        console.log("breeds data:", data)
        return data
    } catch (error) {
        console.log("error fetching breeds:", error)
    }
}

// Call once to log breeds
fetchCatBreeds()

// 3) Get selected value from dropdown
function getDropdownValue() {
    let drop = document.getElementById("factCount")  // matches HTML
    let selected = drop.value
    console.log("Selected number is:", selected)
    return selected
}

// 4) Display cat facts in the page
async function displayCatFacts() {
    let number = getDropdownValue()
    let container = document.getElementById("factsContainer")
    container.innerHTML = "Loading facts..."  // feedback

    try {
        let res = await fetch("https://catfact.ninja/facts?limit=" + number)
        let info = await res.json()
        console.log("API response:", info)

        container.innerHTML = ""  // clear previous facts

        info.data.forEach(function(fact, index) {
            let p = document.createElement("p")
            p.textContent = (index + 1) + ". " + fact.fact  // number + fact
            container.appendChild(p)
        })
    } catch (err) {
        console.log("error getting facts:", err)
        let errP = document.createElement("p")
        errP.textContent = "Could not load facts"
        container.appendChild(errP)
    }
}

// 5) Destructuring Samurai Pizza Cats object
const samuraiPizzaCats = {
    leader: "Speedy Cerviche",
    members: 3,
    base: {
        location: "Little Tokyo",
        name: "Pizza Cat Restaurant",
    },
    catchphrase: "It's cheese time!",
}

// Rename `location` to avoid conflict with browser global
const { leader } = samuraiPizzaCats
const { location: baseLocation } = samuraiPizzaCats.base

console.log("Leader:", leader)
console.log("Base location:", baseLocation)