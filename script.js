
const player = new Audio();


const buttons = document.querySelectorAll('button[data-audio]');


buttons.forEach(button => {
  button.addEventListener('click', () => {
    const audioSrc = button.getAttribute('data-audio');
    player.src = audioSrc;
    player.play();
  });
});
