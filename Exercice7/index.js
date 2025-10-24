const inputValue = document.getElementById("decimalInput");
const convertButton = document.getElementById("convertButton");
const resultParagraph = document.getElementById("binaryResult");


convertButton.addEventListener("click", () => {
    const decimalValue = inputValue.value;
    if (isNaN(decimalValue) ) {
        resultParagraph.innerText = '';
        return;
    }
    let divisionByTwoResult = decimalValue;
    let binaryResult = '';
    while (divisionByTwoResult > 0) {
        const divResult =  Math.floor(divisionByTwoResult/2);
        const currentDivRest = divisionByTwoResult % 2;
        divisionByTwoResult = divResult;
        binaryResult += currentDivRest;
    }
    resultParagraph.innerText = binaryResult.split('').reverse().join('');
})