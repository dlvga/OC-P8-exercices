// Créez votre fonction ici
function calculateAverage(numbers) {
    if (numbers === undefined) {
        return 'No numbers to calculate average';
    } else {
        const sum = numbers?.reduce((acc, currentValue) => acc + currentValue, 0);
        return sum / numbers?.length;
    }
}

// Exemples d'utilisation de la fonction
console.log(calculateAverage([5, 10, 15])) // retourne 10
console.log(calculateAverage([10, 20, 30, 20])) // retourne 20
console.log(calculateAverage()) // No numbers to calculate average

export default calculateAverage
