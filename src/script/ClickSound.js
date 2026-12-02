const clickSound = document.getElementById('click-sound');

document.addEventListener('click', function() {
    clickSound.currentTime = 0;
    clickSound.play();
});
