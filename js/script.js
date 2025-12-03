// Debug logger
const debugBox = document.getElementById('debugLog');
function log(msg) {
  console.log(msg);
  if (debugBox) {
    debugBox.textContent += msg + "\n";
    debugBox.scrollTop = debugBox.scrollHeight;
  }
}

// Playlist initiale (fichiers dans /assets)
const playlist = [
  { title: "Leçon 2-Mon premier concert VCQ", file: "assets/lecon2-mon-premier-concert-vcq.m4a" },
  { title: "Leçon 2-Trois notes à deux VCQ", file: "assets/lecon2-trois-notes-a-deux-vcq.mp3" },
  { title: "Leçon 3-Rock sur le do VCQ", file: "assets/lecon3-rock-sur-le-do-vcq.m4a" },
  { title: "Leçon 3-Sur la ligne de départ duo V2", file: "assets/lecon3-sur-la-ligne-de-depart-duo-v2.mp3" },
  { title: "Leçon 4-Funky mix V2", file: "assets/lecon4-funky-mix-v2.m4a" },
  { title: "Leçon 5-Let's groove-Arnaud Martin", file: "assets/lecon5-lets-groove-arnaud-martin.mp3" },
  { title: "Leçon 5-Récap VCQ", file: "assets/lecon5-recap-vcq.mp3" },
  { title: "Leçon 6-Berceuse-Valse V2", file: "assets/lecon6-berceuse-valse-v2.mp3" },
  { title: "Leçon 6-Zouk cuivré VCQ", file: "assets/lecon6-zouk-cuivre-vcq.mp3" },
  { title: "Leçon 7-Dis sonnes duos croches ", file: "assets/lecon7-dis-sonnes-duos-croches.mp3" }
];

const playlistDiv = document.getElementById('playlist');

// Crée les éléments de playlist
function renderPlaylist() {
  playlistDiv.innerHTML = '';
  playlist.forEach((track, index) => {
    const row = document.createElement('div');
    row.className = 'playlist-item';
    const titleSpan = document.createElement('span');
    titleSpan.className = 'playlist-title';
    titleSpan.textContent = track.title;
    const playBtn = document.createElement('button');
    playBtn.textContent = '▶️';
    playBtn.onclick = () => loadTrack(index, true);
    row.appendChild(titleSpan);
    row.appendChild(playBtn);
    playlistDiv.appendChild(row);
  });
}
renderPlaylist();

// Wavesurfer
const wavesurfer = WaveSurfer.create({
  container: '#waveform',
  waveColor: '#90a4ae',
  progressColor: '#2962ff',
  height: 150,
  responsive: true,
});

let currentIndex = 0;

function loadTrack(i, autoplay=false) {
  currentIndex = i;
  const track = playlist[i];
  log('Chargement piste : ' + track.title);
  wavesurfer.load(track.file);
  if (autoplay) {
    wavesurfer.once('ready', () => wavesurfer.play());
  }
}

// Charger première piste si dispo
if (playlist.length > 0) loadTrack(0, false);

// Boutons lecture
document.getElementById('playBtn').onclick = () => wavesurfer.play();
document.getElementById('pauseBtn').onclick = () => wavesurfer.pause();
document.getElementById('stopBtn').onclick = () => wavesurfer.stop();
document.getElementById('miniPlay').onclick = () => wavesurfer.play();
document.getElementById('miniPause').onclick = () => wavesurfer.pause();

// Vitesse
const speedSlider = document.getElementById('speedSlider');
const speedVal = document.getElementById('speedVal');
speedSlider.oninput = () => {
  const v = parseFloat(speedSlider.value);
  wavesurfer.setPlaybackRate(v);
  speedVal.textContent = v.toFixed(2) + '×';
  log('Vitesse = ' + v.toFixed(2));
};

// Pitch (simple : change playbackRate équivalent, pour éviter les erreurs de libs)
const pitchSlider = document.getElementById('pitchSlider');
const pitchVal = document.getElementById('pitchVal');
pitchSlider.oninput = () => {
  const semitones = parseInt(pitchSlider.value, 10);
  pitchVal.textContent = semitones + ' demi-ton';
  // TODO: branchement d'un vrai moteur de pitch-shift indépendant.
  // Pour l'instant, on ne touche plus à la vitesse ici pour éviter l'effet "accéléré/ralenti".
  log('Pitch (affichage uniquement) = ' + semitones + ' demi-tons');
};

// Ajout de fichier audio
document.getElementById('addAudioBtn').onclick = () => {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'audio/*';
  input.onchange = () => {
    const file = input.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    playlist.push({ title: file.name, file: url });
    renderPlaylist();
    log('Fichier ajouté : ' + file.name);
  };
  input.click();
};

// Thème
let dark = false;
document.getElementById('themeToggle').onclick = () => {
  dark = !dark;
  document.body.dataset.theme = dark ? 'dark' : 'light';
};
