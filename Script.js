// promise example with setTimeout
function myPromiseFunc(){
    return new Promise(function(resolve, reject){
        setTimeout(()=>{
            resolve("promise is done")
        },2000)
    })
}

console.log("before promise")
myPromiseFunc().then(function(result){
    console.log(result)
})
console.log("after promise") // this will run first because of async nature


// async function to fetch cat breeds
async function fetchCatBreeds(){
    try{
        let response = await fetch("https://catfact.ninja/breeds")
        let data = await response.json()
        return data
    }
    catch(error){
        console.log("error happened", error)
    }
}

// call the function and log data
fetchCatBreeds().then((data)=>console.log(data))


// get dropdown value (connects with id='factCount')
function getDropdownValue(){
    let drop = document.getElementById("factCount")
    let selected = drop.value
    console.log("selected number is", selected)
    return selected
}


// display cat facts using /facts endpoint
async function displayCatFacts(){
    try{
        let number = getDropdownValue()
        let res = await fetch("https://catfact.ninja/facts?limit=" + number)
        let info = await res.json()

        let outputDiv = document.getElementById("factsContainer")
        outputDiv.innerHTML = ""  // clear before new facts

        info.data.forEach(function(f){
            let p = document.createElement("p")
            p.textContent = f.fact
            outputDiv.appendChild(p)
        })
    }
    catch(err){
        console.log("something went wrong:", err)
        let errP = document.createElement("p")
        errP.textContent = "Could not load facts"
        document.getElementById("factsContainer").appendChild(errP)
    }
}


// Destructuring Samurai Pizza Cats object
const samuraiPizzaCats = {
	leader: "Speedy Cerviche",
	members: 3,
	base: {
		location: "Little Tokyo",
		name: "Pizza Cat Restaurant",
	},
	catchphrase: "It's cheese time!",
};

// destructure leader and location
const { leader } = samuraiPizzaCats
const { location } = samuraiPizzaCats.base

console.log("Leader:", leader)
console.log("Base location:", location)
