const sliderInput = document.querySelector('.slider__input');
const sliderImage = document.querySelector('.slider__image');

function resizeImage(event) {
  const value = event.target.value;
  sliderImage.style.width = `${value * 3}px`; 
}

const debouncedResize = _.debounce(resizeImage, 200);

sliderInput.addEventListener('input', debouncedResize);


const box = document.getElementById('box');


function moveBox(event) {
  box.style.left = `${event.clientX}px`;
  box.style.top = `${event.clientY}px`;
}


const debouncedMove = _.debounce(moveBox, 100);

window.addEventListener('mousemove', debouncedMove);
