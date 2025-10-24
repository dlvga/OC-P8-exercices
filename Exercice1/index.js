// votre code ici
// retourne tous les nombres pairs entre 2 nombres donnés
function pairNumbers(min, max) {
    // Conversion explicite
    min = Number(min);
    max = Number(max);

    // Vérification que ce sont bien des entiers
    if (!Number.isInteger(min) || !Number.isInteger(max)) {
        throw new TypeError('Les arguments doivent être des entiers (ou des chaînes représentant des entiers).');
    }

    const pairs = [];

    if (min > max) {
        return '';
    }

    for (let i = min; i <= max; i++) {
        if (i % 2 === 0) {
            pairs.push(i);
        }
    }

    return pairs.join(',');
}
export default pairNumbers
