import * as readline from 'readline';
import Mensagens from './mensagens.js';
import Multiplicacao from './multiplicacao.js';
import Soma from './soma.js';
import Subtracao from './subtracao.js';
import Radiciacao from './radiciacao.js';
import Exponenciacao from './exponenciacao.js';
import Divisao from './divisao.js';
let mensagens = new Mensagens();
let iniciar = () => {
    let leitor = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    leitor.question(`Quais são seus números e a operação desejada?\n`, (valor) => {
        let instrucoes = valor.split(' ');
        let numero1 = Number(instrucoes[0]);
        let numero2 = Number(instrucoes[1]);
        let operacao = instrucoes[2];
        if (instrucoes.length == 1) {
            operacao = instrucoes[0];
        }
        console.log(`Estas foram suas instruções: ${instrucoes}\n`);
        let calculo;
        switch (operacao) {
            case 'Soma':
                calculo = new Soma();
                console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`);
                break;
            case 'Subtracao':
                calculo = new Subtracao();
                console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`);
                break;
            case 'Multiplicacao':
                calculo = new Multiplicacao();
                console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`);
                break;
            case 'Radiciacao':
                calculo = new Radiciacao();
                console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`);
                break;
            case 'Exponenciacao':
                calculo = new Exponenciacao();
                console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`);
                break;
            case 'Divisao':
                calculo = new Divisao();
                console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}`);
                break;
            case 'Sair':
                break;
        }
        leitor.close();
        if (operacao != 'Sair') {
            mensagens.comoUsar();
            iniciar();
        }
    });
};
mensagens.boasVindas();
mensagens.listarOpcoes();
mensagens.comoUsar();
iniciar();
//# sourceMappingURL=main.js.map