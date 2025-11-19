const player1 = {
    NOME: "Mario",
    VELOCIDADE: 4,
    MANOBRALIDADE: 3,
    PODER: 3,
    PONTOS: 0,
}

const player2 = {
    NOME: "Bowser",
    VELOCIDADE: 5,
    MANOBRALIDADE: 2,
    PODER: 5,
    PONTOS: 0,
}

const player3 = {
    NOME: "Donkey Kong",
    VELOCIDADE: 2,
    MANOBRALIDADE: 2,
    PODER: 5,
    PONTOS: 0,
}
const player4 = {
    NOME: "Yoshi",
    VELOCIDADE: 2,
    MANOBRALIDADE: 4,
    PODER: 3,
    PONTOS: 0,
}
const player5 = {
    NOME: "Peach",
    VELOCIDADE: 3,
    MANOBRALIDADE: 4,
    PODER: 2,
    PONTOS: 0,
}
const player6 = {
    NOME: "Luigi",
    VELOCIDADE: 3,
    MANOBRALIDADE: 4,
    PODER: 4,
    PONTOS: 0,
}
const arms1 = {
    NOME: "Casco",
}
const arms2 = { 
    NOME: "Banana",
}

async function rollDice(){
    return Math.floor(Math.random() * 6) +1;
}

async function sortCombat(...players) {
    
    const shuffled = players.sort(() => Math.random() - 0.5);

    const combat1 = shuffled[0];
    const combat2 = shuffled[1];

    return { combat1, combat2 };
}

async function sortArms(arms1, arms2) {
    const shuffled = [arms1, arms2].sort(() => Math.random() - 0.5);
    return shuffled[0];
}

async function getRandomBlock(){
    let random = Math.random()
    let result

    switch (true) {
        case random < 0.33:
            result = "RETA"
            break;
        case random < 0.66:
            result = "CURVA"
            break;
        default:
            result = "CONFRONTO"
    }
    return result 
}

async function logRollResult(characterName, block, diceResult, attribute) {
    
         console.log(`${characterName} 🎲 rolou um dado de ${block} ${diceResult} + ${attribute} = ${diceResult + attribute}`)
}

async function playRaceEngine(character1, character2, character3, character4, character5, character6){
    for( let round = 1; round <= 15; round ++){
        console.log(`🏁 Rodada ${round}`);

       // sortear bloco
       let block = await getRandomBlock()
       console.log(`Bloco: ${block}`)

       // rolar dados 
       let diceResult1 =  await rollDice();
       let diceResult2 =  await rollDice();
       let diceResult3 =  await rollDice();
       let diceResult4 =  await rollDice();
       let diceResult5 =  await rollDice();
       let diceResult6 =  await rollDice();
       
       //teste de habilidade
       let totalTesteSkill1 = 0;
       let totalTesteSkill2 = 0;
       let totalTesteSkill3 = 0;
       let totalTesteSkill4 = 0;
       let totalTesteSkill5 = 0;
       let totalTesteSkill6 = 0;

       if(block === "RETA"){
         totalTesteSkill1 = diceResult1 + character1.VELOCIDADE;
         totalTesteSkill2 = diceResult2 + character2.VELOCIDADE;
         totalTesteSkill3 = diceResult3 + character3.VELOCIDADE;
         totalTesteSkill4 = diceResult4 + character4.VELOCIDADE;
         totalTesteSkill5 = diceResult5 + character5.VELOCIDADE;
         totalTesteSkill6 = diceResult6 + character6.VELOCIDADE;
        
         await logRollResult(
            character1.NOME,
            "velocidade",
            diceResult1,
            character1.VELOCIDADE
         );
         await logRollResult(
            character2.NOME,
            "velocidade",
            diceResult2,
            character2.VELOCIDADE
         );
         await logRollResult(
            character3.NOME,
            "velocidade",
            diceResult3,
            character3.VELOCIDADE
         );
         await logRollResult(
            character4.NOME,
            "velocidade",
            diceResult4,
            character4.VELOCIDADE
         );
         await logRollResult(
            character5.NOME,
            "velocidade",
            diceResult5,
            character5.VELOCIDADE
         );
         await logRollResult(
            character6.NOME,
            "velocidade",
            diceResult6,
            character6.VELOCIDADE
         );
         
       }
       if(block === "CURVA"){
         totalTesteSkill1 = diceResult1 + character1.MANOBRALIDADE;
         totalTesteSkill2 = diceResult2 + character2.MANOBRALIDADE;
         totalTesteSkill3 = diceResult3 + character3.MANOBRALIDADE;
         totalTesteSkill4 = diceResult4 + character4.MANOBRALIDADE;
         totalTesteSkill5 = diceResult5 + character5.MANOBRALIDADE;
         totalTesteSkill6 = diceResult6 + character6.MANOBRALIDADE;

         await logRollResult(
            character1.NOME,
            "manobrabilidade",
            diceResult1,
            character1.MANOBRALIDADE
         );
         await logRollResult(
            character2.NOME,
            "manobrabilidade",
            diceResult2,
            character2.MANOBRALIDADE
         );
         await logRollResult(
            character3.NOME,
            "manobrabilidade",
            diceResult3,
            character3.MANOBRALIDADE
         );
         await logRollResult(
            character4.NOME,
            "manobrabilidade",
            diceResult4,
            character4.MANOBRALIDADE
         );
         await logRollResult(
            character5.NOME,
            "manobrabilidade",
            diceResult5,
            character5.MANOBRALIDADE
         );
         await logRollResult(
            character6.NOME,
            "manobrabilidade",
            diceResult6,
            character6.MANOBRALIDADE
         );
       }
       if (block === "CONFRONTO") {

    
    const players = [character1, character2, character3, character4, character5, character6];

    const { combat1, combat2 } = await sortCombat(...players);

    console.log(`🔥 Confronto entre ${combat1.NOME} e ${combat2.NOME}!`);

    const arms1 = { NOME: "Casco" };
    const arms2 = { NOME: "Banana" };

    const arma = await sortArms(arms1, arms2);

    if(arma.NOME === "Banana"){
    console.log(`🎯 Arma sorteada: ${arma.NOME} 🍌`);
    } else{
        console.log(`🎯 Arma sorteada: ${arma.NOME} 🐢`);
    }

    let diceCombat1 = await rollDice();
    let diceCombat2 = await rollDice();

    let powerCombat1 = diceCombat1 + combat1.PODER;
    let powerCombat2 = diceCombat2 + combat2.PODER;

    await logRollResult(combat1.NOME, "poder", diceCombat1, combat1.PODER);
    await logRollResult(combat2.NOME, "poder", diceCombat2, combat2.PODER);

    if (powerCombat1 > powerCombat2) {
        if (combat2.PONTOS > 0) {
            console.log(`${combat1.NOME} venceu o confronto, e ganhou 1 ponto! ${combat2.NOME} perdeu 1 ponto!`);
            combat2.PONTOS--;
            combat1.PONTOS++;
            if (arma.NOME === "Casco") {
                 console.log(`🐢 O Casco dá um impacto forte! Mais 1.5 ponto para ${combat1.NOME}.`);
                 combat1.PONTOS += 1.5;
            }else {
                 console.log(`🍌 A Banana faz o jogador escorregar! Menos 0.5 para ${combat2.NOME}.`);
                 combat2.PONTOS -= 0.5;
            }
        }
        
    } else if (powerCombat2 > powerCombat1) { 
        if (combat1.PONTOS > 0) {
            console.log(`${combat2.NOME} venceu o confronto, e ganhou 1 ponto! ${combat1.NOME} perdeu 1 ponto!`);
            combat1.PONTOS--;
            combat2.PONTOS++;
             if (arma.NOME === "Casco") {
                 console.log(`🐢 O Casco dá um impacto forte! Mais 1.5 pontos para ${combat2.NOME}.`);
                 combat2.PONTOS += 1.5;
            }else {
                 console.log(`🍌 A Banana faz o jogador escorregar! Menos 0.5 para ${combat1.NOME}.`);
                 combat1.PONTOS -= 0.5;
            }
        }
          
    } else {
        console.log("Confronto empatado! Nenhum ponto perdido!");
    }  
      
       } if(totalTesteSkill1 > totalTesteSkill2 && totalTesteSkill1 > totalTesteSkill3 && totalTesteSkill1 > totalTesteSkill4 && totalTesteSkill1 > totalTesteSkill5 && totalTesteSkill1 > totalTesteSkill6){
        console.log(`${character1.NOME} marcou um ponto`);
        character1.PONTOS++;
       }else if(totalTesteSkill2 > totalTesteSkill1 && totalTesteSkill2 > totalTesteSkill3 && totalTesteSkill2 > totalTesteSkill4 && totalTesteSkill2 > totalTesteSkill5 && totalTesteSkill2 > totalTesteSkill6){
        console.log(`${character2.NOME} marcou um ponto`);
        character2.PONTOS++;
       }else if(totalTesteSkill3 > totalTesteSkill1 && totalTesteSkill3 > totalTesteSkill2 && totalTesteSkill3 > totalTesteSkill4 && totalTesteSkill3 > totalTesteSkill5 && totalTesteSkill3 > totalTesteSkill6){
        console.log(`${character3.NOME} marcou um ponto`);
        character3.PONTOS++;
       }else if(totalTesteSkill4 > totalTesteSkill1 && totalTesteSkill4 > totalTesteSkill2 && totalTesteSkill4 > totalTesteSkill3 && totalTesteSkill4 > totalTesteSkill5 && totalTesteSkill4 > totalTesteSkill6){
        console.log(`${character4.NOME} marcou um ponto`);
        character4.PONTOS++;
       }else if(totalTesteSkill5 > totalTesteSkill1 && totalTesteSkill5 > totalTesteSkill2 && totalTesteSkill5 > totalTesteSkill4 && totalTesteSkill5 > totalTesteSkill3 && totalTesteSkill5 > totalTesteSkill6){
        console.log(`${character5.NOME} marcou um ponto`);
        character5.PONTOS++;
       }else if(totalTesteSkill6 > totalTesteSkill1 && totalTesteSkill6 > totalTesteSkill2 && totalTesteSkill6 > totalTesteSkill4 && totalTesteSkill6 > totalTesteSkill5 && totalTesteSkill6 > totalTesteSkill3){
        console.log(`${character6.NOME} marcou um ponto`);
        character6.PONTOS++;
        }

       console.log("-------------------------")
    
    }}

    async function declareWinner(character1, character2, character3, character4, character5, character6){
        console.log("Resultado final:")
        console.log(`${character1.NOME}: ${character1.PONTOS} ponto(s)`);
        console.log(`${character2.NOME}: ${character2.PONTOS} ponto(s)`);
        console.log(`${character3.NOME}: ${character3.PONTOS} ponto(s)`);
        console.log(`${character4.NOME}: ${character4.PONTOS} ponto(s)`);
        console.log(`${character5.NOME}: ${character5.PONTOS} ponto(s)`);
        console.log(`${character6.NOME}: ${character6.PONTOS} ponto(s)`);

        if(character1.PONTOS > character2.PONTOS && character1.PONTOS > character3.PONTOS && character1.PONTOS > character4.PONTOS && character1.PONTOS > character5.PONTOS && character1.PONTOS > character6.PONTOS){
            console.log(`\n ${character1.NOME} foi o vencedor! Parabéns 🏆`);
        } else if(character2.PONTOS > character1.PONTOS && character2.PONTOS > character3.PONTOS && character2.PONTOS > character4.PONTOS && character2.PONTOS > character5.PONTOS && character2.PONTOS > character6.PONTOS){
            console.log(`\n ${character2.NOME} foi o vencedor! Parabéns 🏆`);
        } else if(character3.PONTOS > character1.PONTOS && character3.PONTOS > character2.PONTOS && character3.PONTOS > character4.PONTOS && character3.PONTOS > character5.PONTOS && character3.PONTOS > character6.PONTOS){
            console.log(`\n ${character3.NOME} foi o vencedor! Parabéns 🏆`);
        } else if(character4.PONTOS > character1.PONTOS && character4.PONTOS > character2.PONTOS && character4.PONTOS > character3.PONTOS && character4.PONTOS > character5.PONTOS && character4.PONTOS > character6.PONTOS){
            console.log(`\n ${character4.NOME} foi o vencedor! Parabéns 🏆`);
        } else if(character5.PONTOS > character1.PONTOS && character5.PONTOS > character2.PONTOS && character5.PONTOS > character4.PONTOS && character5.PONTOS > character3.PONTOS && character5.PONTOS > character6.PONTOS){
            console.log(`\n ${character5.NOME} foi o vencedor! Parabéns 🏆`);
        } else if(character6.PONTOS > character1.PONTOS && character6.PONTOS > character2.PONTOS && character6.PONTOS > character4.PONTOS && character6.PONTOS > character5.PONTOS && character6.PONTOS > character3.PONTOS){
            console.log(`\n ${character6.NOME} foi o vencedor! Parabéns 🏆`);
        }else{
            console.log("A corrida terminou em empate");
    }}
    

(async function main(){
    console.log(`🏁 Corrida entre está Começando... \n`);

    await playRaceEngine(player1, player2, player3, player4, player5, player6);
    await declareWinner(player1, player2, player3, player4, player5, player6);
})()
    
