const playButton = document.getElementById("playButton");
const birthdaySong = document.getElementById("birthdaySong");

playButton.addEventListener("click", () => {
  birthdaySong.play();
  alert("🎵 Enjoy the song, Shreya! Happy Birthday! 🎂");
});
