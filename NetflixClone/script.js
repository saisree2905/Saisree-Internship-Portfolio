// =========================
// SEARCH
// =========================

const searchBtn = document.getElementById("searchBtn");

const searchBox = document.getElementById("searchBox");

const searchInput = document.getElementById("searchInput");


searchBtn.addEventListener("click", function () {

    searchBox.classList.toggle("active");

    if (searchBox.classList.contains("active")) {

        searchInput.focus();

    }

});


// =========================
// SEARCH MOVIES
// =========================

searchInput.addEventListener("input", function () {

    const searchTerm =
        searchInput.value.toLowerCase().trim();


    const movieCards =
        document.querySelectorAll(".movie-card");


    movieCards.forEach(function (card) {

        const title =
            card.dataset.title.toLowerCase();

        const genre =
            card.dataset.genre.toLowerCase();


        if (
            title.includes(searchTerm) ||
            genre.includes(searchTerm)
        ) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});


// =========================
// PLAY BUTTON
// =========================

const playBtn =
    document.getElementById("playBtn");


playBtn.addEventListener("click", function () {

    alert(
        "▶ Now playing: The Last Adventure"
    );

});


// =========================
// MORE INFO MODAL
// =========================

const infoBtn =
    document.getElementById("infoBtn");


const movieModal =
    document.getElementById("movieModal");


const closeModal =
    document.getElementById("closeModal");


infoBtn.addEventListener("click", function () {

    movieModal.classList.add("active");

});


closeModal.addEventListener("click", function () {

    movieModal.classList.remove("active");

});


// =========================
// CLOSE MODAL OUTSIDE
// =========================

movieModal.addEventListener("click", function (event) {

    if (event.target === movieModal) {

        movieModal.classList.remove("active");

    }

});


// =========================
// MOVIE CARD CLICK
// =========================

const movieCards =
    document.querySelectorAll(".movie-card");


movieCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const title =
            card.dataset.title;


        alert(
            "Selected movie: " + title
        );

    });

});


// =========================
// HORIZONTAL SCROLL
// =========================

const scrollButtons =
    document.querySelectorAll(".scroll-btn");


scrollButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const targetId =
            button.dataset.target;


        const target =
            document.getElementById(targetId);


        target.scrollBy({

            left: 500,

            behavior: "smooth"

        });

    });

});


// =========================
// PROFILE BUTTON
// =========================

const profileBtn =
    document.getElementById("profileBtn");


profileBtn.addEventListener("click", function () {

    alert(
        "Welcome to StreamFlix! 👋"
    );

});