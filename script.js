const API_URL = "https://api.themoviedb.org/3/movie/popular?api_key=15d2ea6d0dc1d476efbca3eba2b9bbfb&page=1";
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const container = document.getElementById("movie-container");
const loading = document.getElementById("loading");
const button = document.getElementById("loadMoviesBtn");

button.addEventListener("click", fetchMovies);

async function fetchMovies() {
    loading.style.display = "block";
    container.innerHTML = "";

    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        displayMovies(data.results);
    } catch (error) {
        container.innerHTML = "<p>Error loading movies.</p>";
    } finally {
        loading.style.display = "none";
    }
}

function displayMovies(movies) {
    movies.forEach(movie => {
        const poster = movie.poster_path
            ? IMAGE_BASE + movie.poster_path
            : "";

        const movieCard = document.createElement("div");
        movieCard.className = "movie-card";

        movieCard.innerHTML = `
            <img src="${poster}" class="movie-poster" alt="${movie.title}">
            <h3>${movie.title}</h3>
            <p>${movie.overview}</p>
            <p><strong>Release:</strong> ${movie.release_date}</p>
            <p><strong>Rating:</strong> ${movie.vote_average}</p>
        `;

        container.appendChild(movieCard);
    });
}
const audioFile = document.getElementById("audioFile");
const audioPlayer = document.getElementById("audioPlayer");
const fileName = document.getElementById("fileName");
const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");
const dropArea = document.getElementById("dropArea");
const locationText = document.getElementById("location");


audioFile.addEventListener("change", function () {
    const file = this.files[0];
    if (file) {
        fileName.textContent = file.name;
        audioPlayer.src = URL.createObjectURL(file);
    }
});


playBtn.addEventListener("click", () => audioPlayer.play());
pauseBtn.addEventListener("click", () => audioPlayer.pause());


dropArea.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropArea.classList.add("dragover");
});

dropArea.addEventListener("dragleave", () => {
    dropArea.classList.remove("dragover");
});

dropArea.addEventListener("drop", (e) => {
    e.preventDefault();
    dropArea.classList.remove("dragover");

    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("audio/")) {
        fileName.textContent = file.name;
        audioPlayer.src = URL.createObjectURL(file);
        audioPlayer.play();
    }
});


if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
        (position) => {
            locationText.textContent =
                `Latitude: ${position.coords.latitude}, Longitude: ${position.coords.longitude}`;
        },
        () => {
            locationText.textContent = "Location access denied.";
        }
    );
} else {
    locationText.textContent = "Geolocation not supported.";
}
