
const playlist = [
  { name: "RUSSELL!", genre: "Rnb",       song1: "IN N OUT",                 song2: "Diamond Ring",          img: "russell.jpg" },
  { name: "Drake",    genre: "Hip-Hop",   song1: "Teenage Fever",            song2: "Chicago Freestyle",     img: "drake.jpg" },
  { name: "Morgan Wallen", genre: "Country", song1: "Me + All Your Reasons", song2: "Everything I Love",     img: "mw.jpg" },
  { name: "CK YG",    genre: "OPM Rap",   song1: "B4 I Let You Go",          song2: "Love Scars",            img: "ckyg.jpg" },
  { name: "Twenty One Pilots", genre: "Indie-Pop", song1: "Screen",          song2: "Holding On To You",     img: "21pilots.jpg" }
];

document.addEventListener("DOMContentLoaded", () => {
  const tbody = document.getElementById("playlistTable");
  if (!tbody) {
    console.error("Missing <tbody id='playlistTable'> in HTML.");
    return;
  }

  playlist.forEach(artist => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>
        <div class="d-flex align-items-center">
          <img src="${artist.img}" alt="${artist.name}" class="avatar">
          <span class="fw-semibold">${artist.name}</span>
        </div>
      </td>
      <td>${artist.genre}</td>
      <td>${artist.song1}</td>
      <td>${artist.song2}</td>
    `;
    tbody.appendChild(tr);
  });
});
