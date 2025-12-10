const player1 = {
    nome: "Mario",
    velocidade: 4,
    manobrabilidade: 3,
    poder: 3,
    pontos: 0
};
const player2 = {
    nome: "Bowser",
    velocidade: 5,
    manobrabilidade: 2,
    poder: 5,
    pontos: 0
};

async function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
};

async function getRandomBlock() {
    let random = Math.random();
    let result;
    switch (true) {
        case random < 0.33:
            result = 'reta';
            break;
        case random < 0.66:
            result = 'curva';
            break;
        default:
            result = 'confronto';
            break;
    };
    return result;
}

async function logRollResult(character, block, dice, attribute) {
    console.log(`${character}   turn: 🎲 rolou um dado de ${block}: ${dice}`);
    console.log(`${character} result: 🎲 ${dice} + ${attribute} = ${dice + attribute}`);
}

async function declareWinner(charOne, charTwo) {
    if(charOne.pontos > charTwo.pontos) {
        console.log(`${charOne.nome} ganhou a corrida! Parabéns!`);
    } else if(charTwo.pontos > charOne.pontos) {
        console.log(`${charTwo.nome} ganhou a corrida! Parabéns!`);
    } else {
        console.log(`A corrida terminou em empate!`);
    };
};

async function playerRaceEngine(charOne, charTwo) {
    for (let round = 0; round <= 5; round++) {
        console.log('======================================');
        console.log(`🎌 rodada ${round} iniciou!`)
        
        // sortear bloco:
        const block = await getRandomBlock();
        console.log(`Bloco: ${block}`);
        
        // rolar os dados:
        const diceResult1 = await rollDice();
        const diceResult2 = await rollDice();

        // teste de habilidade:
        let testSkill1 = 0;
        let testSkill2 = 0;

        // Condicionais:
        if(block === 'reta') {
            testSkill1 = diceResult1 + charOne.velocidade;
            testSkill2 = diceResult2 + charTwo.velocidade;
            await logRollResult(charOne.nome, 'reta', diceResult1, charOne.velocidade)
            await logRollResult(charTwo.nome, 'reta', diceResult2, charTwo.velocidade)
        } else if(block === 'curva') {
            testSkill1 = diceResult1 + charOne.manobrabilidade;
            testSkill2 = diceResult2 + charTwo.manobrabilidade;
            await logRollResult(charOne.nome, 'curva', diceResult1, charOne.manobrabilidade)
            await logRollResult(charTwo.nome, 'curva', diceResult2, charTwo.manobrabilidade)
        } else {
            testSkill1 = diceResult1 + charOne.poder;
            testSkill2 = diceResult2 + charTwo.poder;

            console.log(`${charOne.nome} confrontou ${charTwo.nome}!`);
            await logRollResult(charOne.nome, 'confronto', diceResult1, charOne.poder)
            await logRollResult(charTwo.nome, 'confronto', diceResult2, charTwo.poder)
            console.log(testSkill1 === testSkill2 ? 'Empate! Nenhum ponto descontado' : '')
        }
        if(block != 'confronto') {
            if(testSkill1>testSkill2) {
                console.log(`${charOne.nome} marcou 1 ponto!`);
                charOne.pontos += 1;
            } else if(testSkill2>testSkill1) {
                console.log(`${charTwo.nome} marcou 1 ponto!`);
                charTwo.pontos += 1;
            } else {
                console.log(`Empate! Ninguém marcou!`);
            }
        } else {
            if(testSkill1 > testSkill2 && charTwo.pontos > 0) {
                console.log(`${charTwo.nome} perdeu 1 ponto!`);
                charTwo.pontos -= 1;
            } else if(testSkill2 > testSkill1 && charOne.pontos > 0) {
                console.log(`${charOne.nome} perdeu 1 ponto!`);
                charOne.pontos -= 1;
            };
        };
        console.log(`${charOne.nome} pontos:`, charOne.pontos);
        console.log(`${charTwo.nome} pontos:`, charTwo.pontos);
    }
    console.log(charOne.pontos);
    console.log(charTwo.pontos);
    
}

async function main() {
    console.log(
        `🏁🎌 Starting new race between ${player1.nome} and ${player2.nome}...\n`
    );

    await playerRaceEngine(player1, player2);
    await declareWinner(player1, player2);
}
main();