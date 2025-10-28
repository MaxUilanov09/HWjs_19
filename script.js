// 1
const inputs = document.querySelectorAll('input');
inputs.forEach(x => x.addEventListener('click', () => document.body.style.backgroundColor = x.value));


// 2
const inputName = document.querySelector('#name-input');
const outputName = document.querySelector('#name-output');

inputName.addEventListener('keydown', () => outputName.textContent = inputName.value);


// 3
const validInput = document.querySelector('#validation-input');

validInput.addEventListener('focusin', () => {
    validInput.classList.contains('valid') ? 
    validInput.classList.remove('valid') : 
    (validInput.classList.contains('invalid') ? 
    validInput.classList.remove('invalid') : '');
})

validInput.addEventListener('focusout', () => {
    (validInput.value.length === parseInt(validInput.attributes.getNamedItem('data-length').value)) ? 
    validInput.classList.add('valid') :
    validInput.classList.add('invalid')
})



// 4
const fontSizeSlider = document.querySelector('#font-size-control');
const outputText = document.querySelector('#text');
outputText.style.fontSize = '50px';

fontSizeSlider.addEventListener('input', () => outputText.style.fontSize = `${fontSizeSlider.value}px`)