import {debounce} from './util.js';

const PICTURES_COUNT = 10;
const Filter = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filterElement = document.querySelector('.img-filters');
let currentFilter = Filter.DEFAULT;
let pictures = [];
let renderFilteredPictures;

const compareRandomly = () => Math.random() - 0.5;

const compareByComments = (pictureA, pictureB) =>
  pictureB.comments.length - pictureA.comments.length;

const getFilteredPictures = () => {
  switch (currentFilter) {
    case Filter.RANDOM:
      return [...pictures].sort(compareRandomly).slice(0, PICTURES_COUNT);
    case Filter.DISCUSSED:
      return [...pictures].sort(compareByComments);
    default:
      return [...pictures];
  }
};

const setOnFilterClick = (cb) => {
  filterElement.addEventListener('click', (evt) => {
    if (!evt.target.classList.contains('img-filters__button')) {
      return;
    }

    const clickedButton = evt.target;
    if (clickedButton.id === currentFilter) {
      return;
    }

    filterElement
      .querySelector('.img-filters__button--active')
      .classList.remove('img-filters__button--active');
    clickedButton.classList.add('img-filters__button--active');
    currentFilter = clickedButton.id;
    cb();
  });
};

const init = (cb) => {
  renderFilteredPictures = debounce(() => cb(getFilteredPictures()));
  setOnFilterClick(renderFilteredPictures);
};

const setPictures = (loadedPictures) => {
  pictures = [...loadedPictures];
  filterElement.classList.remove('img-filters--inactive');
  if (currentFilter !== Filter.DEFAULT) {
    renderFilteredPictures();
  }
};

export {init, setPictures};
