const songs = [
{
    title: "Believer",
    artist: "Imagine Dragons",
    src: "songs/Imagine Dragons - Believer (Audio).mp3"
},
{
    title: "Perfect",
    artist: "Ed Sheeran",
    src: "songs/Perfect - Ed Sheeran.mp3"
}
];
const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const title = document.getElementById("title");
const artist = document.getElementById("artist");

const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

const volume = document.getElementById("volume");
const playlist = document.getElementById("playlist");

let currentSong = 0;


function loadSong(index) {

    audio.src = songs[index].src;

    title.textContent = songs[index].title;
    artist.textContent = songs[index].artist;

    document
        .querySelectorAll("#playlist li")
        .forEach(li => li.classList.remove("active"));

    if (playlist.children[index]) {
        playlist.children[index].classList.add("active");
    }
}

function playSong() {
    audio.play();
    playBtn.textContent = "⏸";
}

function pauseSong() {
    audio.pause();
    playBtn.textContent = "▶";
}

playBtn.addEventListener("click", () => {

    if(audio.paused){
        playSong();
    }else{
        pauseSong();
    }
});

nextBtn.addEventListener("click", () => {

    currentSong = (currentSong + 1) % songs.length;

    loadSong(currentSong);

    playSong();
});

prevBtn.addEventListener("click", () => {

    currentSong =
        (currentSong - 1 + songs.length) % songs.length;

    loadSong(currentSong);

    playSong();
});

audio.addEventListener("loadedmetadata", () => {

    durationEl.textContent =
        formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {

    progress.value =
        (audio.currentTime / audio.duration) * 100 || 0;

    currentTimeEl.textContent =
        formatTime(audio.currentTime);
});

progress.addEventListener("input", () => {

    audio.currentTime =
        (progress.value / 100) * audio.duration;
});

volume.addEventListener("input", () => {

    audio.volume = volume.value;
});

function formatTime(seconds) {

    let mins = Math.floor(seconds / 60);

    let secs = Math.floor(seconds % 60);

    if(secs < 10){
        secs = "0" + secs;
    }

    return `${mins}:${secs}`;
}

audio.addEventListener("ended", () => {

    currentSong = (currentSong + 1) % songs.length;

    loadSong(currentSong);

    playSong();
});

songs.forEach((song,index)=>{

    const li = document.createElement("li");

    li.textContent =
        `${song.title} - ${song.artist}`;

    li.addEventListener("click",()=>{

        currentSong = index;

        loadSong(currentSong);

        playSong();
    });

    playlist.appendChild(li);
});

loadSong(currentSong);