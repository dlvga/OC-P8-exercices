const myButton = document.querySelector('#myButton');
const paragraphForClickedButton = document.querySelector('#button-clicked');

myButton.addEventListener('click', () => {
    console.log('clicked');
    paragraphForClickedButton.innerHTML = 'Bonjour, vous avez cliqué sur le bouton !'
})