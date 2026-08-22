
const playBtn = document.getElementById("playBtn"); 
const songTitle = document.getElementById("songTitle");
const audioPlayer = document.getElementById("audioPlayer");
const progressBar = document.getElementById("progressBar");
const volumeBar = document.getElementById("volumeBar");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const songImage = document.getElementById("songImage");
const searchBox = document.getElementById("searchBox");


const playlistCards = document.querySelectorAll(".playlist-card");
const topCards = document.querySelectorAll(".top-card"); 

let isPlaying = false;
let currentSong = 0;

// songs list
const songs = [
    { title: "Chill Hits", file: "songs/song1.mp3", image: "images/song1.jpg" },
    { title: "Arijit Mix", file: "songs/arijit.jpg", image: "images/arijit.jpg" },
    { title: "Liked Songs", file: "songs/song3.mp3", image: "images/liked.jpg" }
];


function loadSong(index) {
    if (songs[index]) {
        audioPlayer.src = songs[index].file;
        songTitle.textContent = songs[index].title;
        songImage.src = songs[index].image;
    }
}


loadSong(currentSong);


playBtn.addEventListener("click", () => {
    if (isPlaying) {
        audioPlayer.pause();
        playBtn.classList.remove("fa-circle-pause");
        playBtn.classList.add("fa-circle-play");
    } else {
        audioPlayer.play().catch(err => console.log("Audio file format issue or path wrong: ", err));
        playBtn.classList.remove("fa-circle-play");
        playBtn.classList.add("fa-circle-pause");
    }
    songTitle.textContent = songs[currentSong].title;
    isPlaying = !isPlaying;
});

audioPlayer.addEventListener("timeupdate", () => {
    if (audioPlayer.duration) {
        const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        progressBar.value = progress;
        
        document.querySelector(".time-elapsed").textContent = formatTime(audioPlayer.currentTime);
        document.querySelector(".total-duration").textContent = formatTime(audioPlayer.duration);
    }
});

function formatTime(secs) {
    let min = Math.floor(secs / 60);
    let sec = Math.floor(secs % 60);
    if (sec < 10) sec = `0${sec}`;
    return `${min}:${sec}`;
}

progressBar.addEventListener("input", () => {
    if (audioPlayer.duration) {
        audioPlayer.currentTime = (progressBar.value / 100) * audioPlayer.duration;
    }
});

volumeBar.addEventListener("input", () => {
    audioPlayer.volume = volumeBar.value / 100;
});

nextBtn.addEventListener("click", () => {
    currentSong = (currentSong + 1) % songs.length;
    changeSong(currentSong);
});

prevBtn.addEventListener("click", () => {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    changeSong(currentSong);
});

audioPlayer.addEventListener("ended", () => {
    currentSong = (currentSong + 1) % songs.length;
    changeSong(currentSong);
});

function changeSong(index) {
    loadSong(index);
    audioPlayer.play().catch(err => {});
    playBtn.classList.remove("fa-circle-play");
    playBtn.classList.add("fa-circle-pause");
    isPlaying = true;
}

searchBox.addEventListener("keyup", () => {
    let searchText = searchBox.value.toLowerCase();
    playlistCards.forEach((card) => {
        let heading = card.querySelector("h4");
        if (heading) {
            let title = heading.textContent.toLowerCase();
            card.style.display = title.includes(searchText) ? "block" : "none";
        }
    });
});

playlistCards.forEach((item) => {
    item.addEventListener("click", () => {
        if (item.dataset.index !== undefined) {
            currentSong = Number(item.dataset.index);
            changeSong(currentSong);
        }
    });
});

const playerLikeBtn = document.querySelector(".player-like-btn");
if (playerLikeBtn) {
    playerLikeBtn.addEventListener("click", () => {
        playerLikeBtn.classList.toggle("fa-regular");
        playerLikeBtn.classList.toggle("fa-solid");
        playerLikeBtn.style.color = playerLikeBtn.classList.contains("fa-solid") ? "#1db954" : "#a7a7a7";
    });
}