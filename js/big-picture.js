import {isEscapeKey} from './util.js';

const COMMENTS_PER_PAGE = 5;

const bigPictureElement = document.querySelector('.big-picture');
const bigPictureImage = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const commentsListElement = bigPictureElement.querySelector('.social__comments');
const descriptionElement = bigPictureElement.querySelector('.social__caption');
const commentCountBlock = bigPictureElement.querySelector('.social__comment-count');
const shownCommentsElement = commentCountBlock.querySelector('.social__comment-shown-count');
const totalCommentsElement = commentCountBlock.querySelector('.social__comment-total-count');
const commentsLoaderBlock = bigPictureElement.querySelector('.comments-loader');
const closeButtonElement = bigPictureElement.querySelector('.big-picture__cancel');

let currentComments = [];
let shownCommentsCount = 0;

const createCommentElement = ({avatar, name, message}) => {
  const commentItem = document.createElement('li');
  commentItem.classList.add('social__comment');

  const pictureElement = document.createElement('img');
  pictureElement.classList.add('social__picture');
  pictureElement.src = avatar;
  pictureElement.alt = name;
  pictureElement.width = 35;
  pictureElement.height = 35;

  const textElement = document.createElement('p');
  textElement.classList.add('social__text');
  textElement.textContent = message;

  commentItem.append(pictureElement, textElement);
  return commentItem;
};

const updateCommentCounter = () => {
  const total = currentComments.length;

  shownCommentsElement.textContent = shownCommentsCount;
  totalCommentsElement.textContent = total;
};

const renderNextComments = () => {
  const nextComments = currentComments.slice(
    shownCommentsCount,
    shownCommentsCount + COMMENTS_PER_PAGE
  );

  const fragment = document.createDocumentFragment();
  nextComments.forEach((comment) => {
    fragment.append(createCommentElement(comment));
  });

  commentsListElement.append(fragment);
  shownCommentsCount += nextComments.length;

  updateCommentCounter();

  if (shownCommentsCount >= currentComments.length) {
    commentsLoaderBlock.classList.add('hidden');
  } else {
    commentsLoaderBlock.classList.remove('hidden');
  }
};

const onCommentsLoaderClick = (evt) => {
  evt.preventDefault();
  renderNextComments();
};

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPicture();
  }
};

const onCloseButtonClick = (evt) => {
  evt.preventDefault();
  closeBigPicture();
};

const openBigPicture = (photo) => {
  bigPictureImage.src = photo.url;
  bigPictureImage.alt = photo.description;
  likesCountElement.textContent = photo.likes;
  descriptionElement.textContent = photo.description;

  currentComments = photo.comments;
  shownCommentsCount = 0;
  commentsListElement.innerHTML = '';

  commentCountBlock.classList.remove('hidden');
  renderNextComments();

  bigPictureElement.classList.remove('hidden');
  document.body.classList.add('modal-open');

  commentsLoaderBlock.addEventListener('click', onCommentsLoaderClick);
  document.addEventListener('keydown', onDocumentKeydown);
  closeButtonElement.addEventListener('click', onCloseButtonClick);
};

function closeBigPicture() {
  bigPictureElement.classList.add('hidden');
  document.body.classList.remove('modal-open');

  commentsLoaderBlock.removeEventListener('click', onCommentsLoaderClick);
  document.removeEventListener('keydown', onDocumentKeydown);
  closeButtonElement.removeEventListener('click', onCloseButtonClick);
}

export {openBigPicture};
