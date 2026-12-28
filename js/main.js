import {getData} from './api.js';
import {renderPictures} from './pictures.js';
import {openBigPicture} from './big-picture.js';
import {showLoadErrorAlert} from './alerts.js';
import {setUserFormSubmit} from './form.js';
import {init as initFilter, setPictures} from './filters.js';

const renderGallery = (photos) => {
  renderPictures(photos, openBigPicture);
};

initFilter(renderGallery);

getData()
  .then((photos) => {
    renderGallery(photos);
    setPictures(photos);
  })
  .catch(() => {
    showLoadErrorAlert('Не удалось загрузить данные. Попробуйте обновить страницу');
  });

setUserFormSubmit();
