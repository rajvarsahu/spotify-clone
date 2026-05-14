const songCards = document.querySelectorAll(".song-card");
const playBtn = document.getElementById("playBtn");
const progressBar = document.getElementById("progressBar");
const songTitle = document.getElementById("songTitle");
const gif = document.getElementById("gif");

let currentAudio = new Audio();
let currentSong = "";
let isPlaying = false;

songCards.forEach((card) => {

    card.addEventListener("click", () => {

        currentSong = card.getAttribute("data-song");

        currentAudio.pause();

        currentAudio = new Audio(currentSong);

        currentAudio.play();

        songTitle.innerText =
            card.querySelector("h3").innerText;

        playBtn.innerHTML =
            `<i class="fa-solid fa-pause"></i>`;

        gif.style.opacity = 1;

        isPlaying = true;

        // Progress Bar
        currentAudio.addEventListener("timeupdate", () => {

            progressBar.value =
                (currentAudio.currentTime / currentAudio.duration) * 100;

        });

    });

});

playBtn.addEventListener("click", () => {

    if(currentSong === ""){
        alert("Select a song first");
        return;
    }

    if(isPlaying){

        currentAudio.pause();

        playBtn.innerHTML =
            `<i class="fa-solid fa-play"></i>`;

        gif.style.opacity = 0;

        isPlaying = false;

    } else {

        currentAudio.play();

        playBtn.innerHTML =
            `<i class="fa-solid fa-pause"></i>`;

        gif.style.opacity = 1;

        isPlaying = true;
    }

});

progressBar.addEventListener("input", () => {

    currentAudio.currentTime =
        (progressBar.value / 100) * currentAudio.duration;

});