import './form.js';
import {getData} from './api.js';
import {renderPictures} from './pictures.js';
import {openBigPicture} from './big-picture.js';
import {showLoadErrorAlert} from './alerts.js';
import {setUserFormSubmit} from './form.js';
import {init as initFilter} from './filters.js';

const renderGallery = (photos) => {
  renderPictures(photos, openBigPicture);
};

getData()
  .then((photos) => {
    renderGallery(photos);
    initFilter(photos, renderGallery);
  })
  .catch(() => {
    showLoadErrorAlert('Не удалось загрузить данные. Попробуйте обновить страницу');
  });

setUserFormSubmit();
