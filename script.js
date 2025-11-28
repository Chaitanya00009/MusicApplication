/* -----------------------------------------
   SONG DATABASE
-------------------------------------------- */

let album = [
  {
    id: 1,
    name: "OG",
    artist: "Pawan",
    img: "./songs/Og.webp",
    genre: "folk",
    source: "./songs/Guns.mp3",
  },
  {
    id: 2,
    name: "Coolie",
    artist: "Rajini",
    img: "./songs/coolei.webp",
    genre: "pop",
    source: "./songs/Powerhouse.mp3",
  },
  {
    id: 3,
    name: "Tu",
    artist: "Allahu Akbhaaaaa",
    img: "./songs/Tu.webp",
    genre: "hiphop",
    source: "./songs/Tu.mp3",
  },
  {
    id: 4,
    name: "Vardaan",
    artist: "Carry",
    img: "./songs/vardaan.webp",
    genre: "folk",
    source: "./songs/VARDAAN.mp3",
  },
];

/* -----------------------------------------
   DOM ELEMENTS
-------------------------------------------- */
const allSongsList = document.getElementById("allSongsList");
const filterSelect = document.getElementById("filter");
const searchSongsInput = document.getElementById("searchSongs");

const displayImg = document.querySelector(".displaycard img");
const audioPlayer = document.querySelector(".audioplayer audio");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const addPlaylistBtn = document.getElementById("addPlaylistBtn");

const playlistInput = document.getElementById("playlist");
const createPlaylistBtn = document.getElementById("createPlaylistBtn");

const currentPlaylistTitle = document.getElementById("currentPlaylistTitle");
const currentPlaylistSongs = document.getElementById("currentPlaylistSongs");
const searchPlaylistSongsInput = document.getElementById("searchPlaylistSongs");
const allPlaylistsDiv = document.getElementById("allPlaylists");
const searchPlaylistsInput = document.getElementById("searchPlaylists");

let currentIndex = 0;
let playlists = {};
let selectedPlaylist = null;

/* -----------------------------------------
   SHOW SONG LIST (with search & filter)
-------------------------------------------- */
function showSongs() {
  const genre = filterSelect.value || "all";
  const searchQuery = searchSongsInput.value.toLowerCase();

  allSongsList.innerHTML = "";

  let filtered =
    genre === "all" ? album : album.filter((s) => s.genre === genre);

  filtered = filtered.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery) ||
      s.artist.toLowerCase().includes(searchQuery)
  );

  filtered.forEach((song) => {
    let p = document.createElement("p");
    p.textContent = `${song.name} - ${song.artist}`;
    p.style.cursor = "pointer";
    p.style.display = "block";

    p.addEventListener("click", () => {
      currentIndex = album.findIndex((s) => s.id === song.id);
      renderCurrentSong();
    });

    allSongsList.appendChild(p);
  });
}
showSongs();

filterSelect.addEventListener("change", showSongs);
searchSongsInput.addEventListener("input", showSongs);

/* -----------------------------------------
   SHOW CURRENT SONG
-------------------------------------------- */
function renderCurrentSong() {
  let s = album[currentIndex];
  displayImg.src = s.img;
  audioPlayer.src = s.source;
  audioPlayer.play();
}
renderCurrentSong();

/* -----------------------------------------
   NEXT / PREV
-------------------------------------------- */
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % album.length;
  renderCurrentSong();
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + album.length) % album.length;
  renderCurrentSong();
});

/* -----------------------------------------
   ADD TO PLAYLIST
-------------------------------------------- */
addPlaylistBtn.addEventListener("click", () => {
  if (!selectedPlaylist) return;
  let songID = album[currentIndex].id;
  if (!playlists[selectedPlaylist].includes(songID)) {
    playlists[selectedPlaylist].push(songID);
  }
  renderPlaylistSongs(selectedPlaylist);
});

/* -----------------------------------------
   CREATE PLAYLIST
-------------------------------------------- */
createPlaylistBtn.addEventListener("click", () => {
  let name = playlistInput.value.trim();
  if (!name) return;
  if (playlists[name]) {
    alert("Playlist already exists!");
    return;
  }
  playlists[name] = [];
  playlistInput.value = "";
  renderAllPlaylists();
});

/* -----------------------------------------
   RENDER ALL PLAYLISTS (with search)
-------------------------------------------- */
function renderAllPlaylists() {
  allPlaylistsDiv.innerHTML = "";

  const searchQuery = searchPlaylistsInput.value.toLowerCase();

  Object.keys(playlists)
    .filter((name) => name.toLowerCase().includes(searchQuery))
    .forEach((name) => {
      let btn = document.createElement("button");
      btn.textContent = name;
      btn.classList.add("playlist-btn");
      btn.style.width = "100%";
      btn.style.marginTop = "10px";

      btn.addEventListener("click", () => {
        selectedPlaylist = name;
        renderPlaylistSongs(name);
      });

      allPlaylistsDiv.appendChild(btn);
    });
}

searchPlaylistsInput.addEventListener("input", renderAllPlaylists);

/* -----------------------------------------
   RENDER SONGS INSIDE CURRENT PLAYLIST (with Remove and search)
-------------------------------------------- */
function renderPlaylistSongs(listName) {
  currentPlaylistTitle.textContent = `Current Playlist: ${listName}`;
  currentPlaylistSongs.innerHTML = "";

  if (!playlists[listName]) return;

  const searchQuery = searchPlaylistSongsInput.value.toLowerCase();

  playlists[listName]
    .map((id) => album.find((song) => song.id === id))
    .filter(
      (s) =>
        s.name.toLowerCase().includes(searchQuery) ||
        s.artist.toLowerCase().includes(searchQuery)
    )
    .forEach((s) => {
      let songDiv = document.createElement("div");
      songDiv.classList.add("playlist-song-container");
      songDiv.style.display = "flex";
      songDiv.style.justifyContent = "space-between";
      songDiv.style.alignItems = "center";
      songDiv.style.marginBottom = "5px";

      let p = document.createElement("p");
      p.textContent = `${s.name} — ${s.artist}`;
      p.style.cursor = "pointer";
      p.style.margin = "0";

      p.addEventListener("click", () => {
        currentIndex = album.findIndex((x) => x.id === s.id);
        renderCurrentSong();
      });

      let removeBtn = document.createElement("button");
      removeBtn.textContent = "Remove";
      removeBtn.style.marginLeft = "10px";
      removeBtn.addEventListener("click", () => {
        playlists[listName] = playlists[listName].filter(
          (songId) => songId !== s.id
        );
        renderPlaylistSongs(listName);
      });

      songDiv.appendChild(p);
      songDiv.appendChild(removeBtn);

      currentPlaylistSongs.appendChild(songDiv);
    });
}

searchPlaylistSongsInput.addEventListener("input", () => {
  if (selectedPlaylist) renderPlaylistSongs(selectedPlaylist);
});

/* -----------------------------------------
   THEME TOGGLE
-------------------------------------------- */
const toggle = document.getElementById("modeToggle");
const body = document.body;

toggle.addEventListener("change", () => {
  if (toggle.checked) {
    body.classList.add("dark");
  } else {
    body.classList.remove("dark");
  }
});
