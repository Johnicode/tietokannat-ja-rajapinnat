const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Anna ensimmäinen luku: ", (syote1) => {
    rl.question("Anna toinen luku: ", (syote2) => {
        const luku1 = Number(syote1);
        const luku2 = Number(syote2);

        if (luku1 > luku2) {
            console.log(`Suurempi luku on: ${luku1}`);
        } else if (luku2 > luku1) {
            console.log(`Suurempi luku on: ${luku2}`);
        } else {
            console.log("Luvut ovat yhtä suuret.");
        }

        rl.close();
    });
});