const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const DEFAULT_SCALE = 100;

const uploadForm = document.querySelector('.img-upload__form');
const imagePreview = uploadForm.querySelector('.img-upload__preview img');
const scaleElement = uploadForm.querySelector('.scale');
const scaleControlSmaller = scaleElement.querySelector('.scale__control--smaller');
const scaleControlBigger = scaleElement.querySelector('.scale__control--bigger');
const scaleControlValue = scaleElement.querySelector('.scale__control--value');

const applyScale = (value) => {
  scaleControlValue.value = `${value}%`;
  imagePreview.style.transform = `scale(${value / 100})`;
};

const onSmallerButtonClick = () => {
  const currentValue = parseInt(scaleControlValue.value, 10);
  const nextValue = Math.max(MIN_SCALE, currentValue - SCALE_STEP);
  applyScale(nextValue);
};

const onBiggerButtonClick = () => {
  const currentValue = parseInt(scaleControlValue.value, 10);
  const nextValue = Math.min(MAX_SCALE, currentValue + SCALE_STEP);
  applyScale(nextValue);
};

const resetScale = () => {
  applyScale(DEFAULT_SCALE);
};

scaleControlSmaller.addEventListener('click', onSmallerButtonClick);
scaleControlBigger.addEventListener('click', onBiggerButtonClick);

export {resetScale};
