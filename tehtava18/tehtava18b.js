const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


rl.question("Anna sana: ", (sana) => {
    const pieniSana = sana.trim().toLowerCase();
    const kaannetty = pieniSana.split('').reverse().join('');

    if (pieniSana === kaannetty) {
        console.log(`Sana "${sana}" on palindromi.`);
    } else {
        console.log(`Sana "${sana}" ei ole palindromi.`);
    }

    rl.close();
});
