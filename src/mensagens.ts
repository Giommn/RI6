export default class Mensagens {
    
    public listarOpcoes = () => {
        console.log('Neste programa é possível:')
        console.log(`Somar, Subtrair, Multiplicar, Exponenciar, Radiciar e Dividir números\n`)
    }

    public comoUsar = () => {
        console.log(`Para utilizar digite os números e a opção de cálculo separados por espaço: "3.6 1.4 Subtrair"`)
        console.log(`O resultado da subtração será 2.2`)
        console.log(`Para encerrar digite "Sair"\n`)
    }

    public boasVindas = () => {
        console.log('\nBem-vindo a calculadora polimorfica\n')
    }
}