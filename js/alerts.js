import {isEscapeKey} from './util.js';

const ALERT_SHOW_TIME = 5000;
const successTemplate = document.querySelector('#success').content.querySelector('.success');
const errorTemplate = document.querySelector('#error').content.querySelector('.error');

const showLoadErrorAlert = (message) => {
  const alertElement = document.createElement('div');
  alertElement.classList.add('data-error');
  alertElement.style.position = 'fixed';
  alertElement.style.zIndex = '100';
  alertElement.style.left = '0';
  alertElement.style.top = '0';
  alertElement.style.right = '0';
  alertElement.style.padding = '12px 16px';
  alertElement.style.fontSize = '18px';
  alertElement.style.textAlign = 'center';
  alertElement.style.color = '#ffffff';
  alertElement.style.backgroundColor = '#ff4d4d';
  alertElement.textContent = message;

  document.body.append(alertElement);

  setTimeout(() => {
    alertElement.remove();
  }, ALERT_SHOW_TIME);
};

const showMessageModal = (template, buttonSelector, blockSelector) => {
  const modalElement = template.cloneNode(true);
  const innerBlock = modalElement.querySelector(blockSelector);
  const closeButton = modalElement.querySelector(buttonSelector);

  const closeModal = () => {
    modalElement.remove();
    document.removeEventListener('keydown', onDocumentKeydown);
  };

  function onDocumentKeydown(evt) {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      evt.stopPropagation();
      closeModal();
    }
  }

  const onModalClick = (evt) => {
    if (!innerBlock.contains(evt.target)) {
      closeModal();
    }
  };

  closeButton.addEventListener('click', closeModal);
  modalElement.addEventListener('click', onModalClick);
  document.addEventListener('keydown', onDocumentKeydown);
  document.body.append(modalElement);
};

const showSuccessMessage = () => {
  showMessageModal(successTemplate, '.success__button', '.success__inner');
};

const showErrorMessage = () => {
  showMessageModal(errorTemplate, '.error__button', '.error__inner');
};

export {showLoadErrorAlert, showSuccessMessage, showErrorMessage};
