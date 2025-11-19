import './styles/variables.css';
import './styles/main.scss';

const ratingModal = document.querySelector('.feedback-modal__content--rating');
const successModal = document.querySelector('.feedback-modal__content--success');

const ratingContainer = document.querySelector('.rating-container');
const ratingButtons = document.querySelectorAll('.rating-container__button');
const submitButton = document.querySelector('.feedback-modal__btn');

const ratingResult = document.querySelector('.feedback-modal__result');
let currentRating = null;

function setActive(selectedButton) {
  selectedButton.classList.add('rating-container__button--active');

  let ratingValue = selectedButton.getAttribute('data-rating');
  return ratingValue;
}

function clearActive(ratingButtons) {
  ratingButtons.forEach(ratingButton => {
    ratingButton.classList.remove('rating-container__button--active');
  });
}

ratingContainer.addEventListener('click', function(evt) {
  const ratingButton = evt.target.closest('.rating-container__button');
  if(ratingButton) {
    clearActive(ratingButtons);
    currentRating = setActive(ratingButton);
  }
});

submitButton.addEventListener ('click', function(evt) {
  if(currentRating !== null) {
    evt.preventDefault();
    ratingModal.classList.add('hidden');
    successModal.classList.remove('hidden');
    ratingResult.textContent = currentRating;
  }
});