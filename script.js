const searchBox = document.getElementById("searchResults")

function getSongs() {
    fetch("https://striveschool-api.herokuapp.com/api/deezer/search?q=eminem")
        .then(res => res.json())
        .then(songs => listSongs(songs.data))
        .catch(err => console.error(err))
}

getSongs()

function listSongs(songs) {
    for (const song of songs) {
        const card = createSongCard(song)
        searchBox.appendChild(card)
    }
}

function createSongCard(song) {
    const col = document.createElement("div")
    col.classList.add("col", "mx-2", "my-2")
    const card = document.createElement("div")
    card.classList.add("card")
    col.appendChild(card)
    const img = document.createElement("img")
    img.classList.add("card-img-top" , "img-fluid", "display-block", "mx-auto")
    img.src = song.album.cover_small
    card.appendChild(img)
    const cardBody = document.createElement("div")
    cardBody.classList.add("card-body")
    card.appendChild(cardBody)
    const title = document.createElement("h5")
    title.classList.add("card-title" ,  "text-dark")
    title.innerText = song.title
    cardBody.appendChild(title)
    const artist =document.createElement("p")
    artist.classList.add("card-text" , "text-dark")
    artist.innerText = song.artist.name
    cardBody.appendChild(artist)
    const link = document.createElement("a")
    link.classList.add("btn", "btn-primary")
    link.href = song.preview
    link.innerText = "Listen"
    cardBody.appendChild(link)
    return col
}