// Add audio files to the music folder, then add them to the matching list.
const coversAndRemakes = [
  // { title: "Song title", artist: "Original artist", file: "music/song-file.mp3" },
  { title: "Moon River", artist: "Originally by Frank Ocean", file: "music/remakes/moonrivermixedbetter.wav" },
  { title: "New Slaves (outro)", artist: "Originally by Kanye West", file: "music/remakes/newslavesremake.wav" },
  { title: "Nikes (first part)", artist: "Originally by Frank Ocean", file: "music/remakes/nikes.wav" },
  { title: "How To Disappear Completely", artist: "Originally by Radiohead", file: "music/remakes/howtodisappearcompletely.wav" },
  { title: "Creep", artist: "Originally by Radiohead", file: "music/remakes/creep.wav" },
  { title: "Innocence", artist: "Originally by Daniel Caesar", file: "music/remakes/innocence.wav" },
  { title: "Let Down", artist: "Originally by Radiohead", file: "music/remakes/letdown1.3.wav" },
];

const originalSongs = [
  // { title: "Song title", file: "music/song-file.mp3" },
  { title: "midiharmony.wav", file: "music/makes/midiharmony.wav" },
  { title: "wehavetheweekndathome.wav", file: "music/makes/theweekndtypebeat.wav" },
  { title: "myeomnispheregreier.wav", file: "music/makes/myeomnispheregreier.wav" },
  { title: "shoty.wav", file: "music/makes/thisisbratthhhhiiiooootypebeat.wav" },
  { title: "5unison.wav", file: "music/makes/travisscott5unisonsynthbeat.wav" },
  { title: "artistdrums.wav", file: "music/makes/artistdrums.wav" },
  { title: "clashroyaleovertime.wav", file: "music/makes/clashroyaleovertime.wav" },
  { title: "pitchperfect.wav", file: "music/makes/peachperfect.wav" },
  { title: "midiharmony2.wav", file: "music/makes/peachperferct2.wav" },
  { title: "educationalyoutubevideooutrotypebeat.wav", file: "music/makes/ytessayoutroahhhhsang.wav" },
];

function renderTracks(containerId, tracks, emptyMessage) {
  const trackList = document.querySelector(containerId);

  if (tracks.length === 0) {
    const message = document.createElement("p");
    message.className = "empty-message";
    message.textContent = emptyMessage;
    trackList.append(message);
  }

  for (const track of tracks) {
    const card = document.createElement("article");
    card.className = "track";

    const title = document.createElement("h3");
    title.textContent = track.title;
    card.append(title);

    if (track.artist) {
      const artist = document.createElement("p");
      artist.textContent = track.artist;
      card.append(artist);
    }

    const audio = document.createElement("audio");
    audio.controls = true;
    audio.preload = "none";
    audio.volume = 0.5;

    const source = document.createElement("source");
    source.src = track.file
      .split("/")
      .map((segment) => encodeURIComponent(segment))
      .join("/");
    audio.append(source);

    card.append(audio);
    trackList.append(card);
  }
}

renderTracks("#covers", coversAndRemakes, "No remakes or covers added yet.");
renderTracks("#originals", originalSongs, "No original songs added yet.");
