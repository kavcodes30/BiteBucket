
const addBtn = document.getElementById("addPlaceBtn")
const modal = document.getElementById("modal")
const form = document.getElementById("placeForm")

const container = document.getElementById("placesContainer")
const visitedContainer = document.getElementById("visitedContainer")

let places = JSON.parse(localStorage.getItem("places")) || []


addBtn.onclick = () => {
    modal.style.display = "flex"
}


window.onclick = (e) => {
    if (e.target == modal) {
        modal.style.display = "none"
    }
}


form.addEventListener("submit", (e) => {

    e.preventDefault()

    const place = {

        id: Date.now(),

        name: document.getElementById("name").value,

        address: document.getElementById("address").value,

        phone: document.getElementById("phone").value,

        dish: document.getElementById("dish").value,

        notes: document.getElementById("notes").value,

        category: document.getElementById("category").value,

        priority: document.getElementById("priority").value,

        visited: false

    }

    places.push(place)

    savePlaces()

    renderPlaces()

    form.reset()

    modal.style.display = "none"

    showToast("Place Added!")

})


function savePlaces() {

    localStorage.setItem("places", JSON.stringify(places))

}


function renderPlaces() {

    container.innerHTML = ""
    visitedContainer.innerHTML = ""

    places.forEach(place => {

        const card = document.createElement("div")

        card.className = "card"

        let priorityClass = ""

        if (place.priority === "Must Try") priorityClass = "must"
        if (place.priority === "Maybe") priorityClass = "maybe"
        if (place.priority === "Low") priorityClass = "low"


        card.innerHTML = `

<h3>${place.name}</h3>

<p>📍 ${place.address}</p>

<p>🍜 ${place.dish}</p>

<p>${place.notes}</p>

<span class="tag ${priorityClass}">${place.priority}</span>

<div class="card-buttons">

<button onclick="markVisited(${place.id})">Visited</button>

<button onclick="deletePlace(${place.id})">Delete</button>

</div>

`


        if (place.visited) {
            visitedContainer.appendChild(card)
        } else {
            container.appendChild(card)
        }

    })

}


function markVisited(id) {

    places = places.map(place => {

        if (place.id === id) {

            place.visited = true

        }

        return place

    })

    savePlaces()

    renderPlaces()

    showToast("Marked as Visited")

}


function deletePlace(id) {

    places = places.filter(place => place.id !== id)

    savePlaces()

    renderPlaces()

    showToast("Place Deleted")

}


function showToast(message) {

    const toast = document.getElementById("toast")

    toast.innerText = message

    toast.style.display = "block"

    setTimeout(() => {
        toast.style.display = "none"
    }, 2000)

}


renderPlaces()

fetch("http://localhost:5000/places")
.then(res => res.json())
.then(data => {
    console.log(data)
})