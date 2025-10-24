const buttons = document.querySelectorAll('button');
const input = document.querySelector('input');
buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        console.log(e.target.textContent);
        e.preventDefault();
        if (e.target.textContent.toLowerCase() === 'c') {
            input.value = '';
        } else if (e.target.textContent === '=') {
            const inputString = input.value;
            const parts = inputString.match(/\d+|[+\-*/]/g);

            // Traiter * et / en priorité
            for (let i = 1; i < parts.length; i += 2) {
                if (parts[i] === '*' || parts[i] === '/') {
                    const left = parseFloat(parts[i - 1]);
                    const right = parseFloat(parts[i + 1]);

                    if (isNaN(left) || isNaN(right)) {
                        input.value = 'Erreur';
                        return;
                    }

                    if (parts[i] === '/' && right === 0) {
                        input.value = 'Division by zero is not allowed';
                        return;
                    }

                    const result = parts[i] === '*' ? left * right : left / right;
                    parts.splice(i - 1, 3, result);
                    i -= 2;
                }
            }

            // Traiter + et - ensuite
            for (let i = 1; i < parts.length; i += 2) {
                if (parts[i] === '+' || parts[i] === '-') {
                    const left = parseFloat(parts[i - 1]);
                    const right = parseFloat(parts[i + 1]);
                    const result = parts[i] === '+' ? left + right : left - right;
                    parts.splice(i - 1, 3, result);
                    i -= 2;
                }
            }

            input.value = parts[0];

            console.log(parts);
        } else {
            input.value += e.target.textContent;
        }
    })
})