type Resposta = string[];
type Peso = number[];

class Exame {
    private peso: Peso;
    private resposta: Resposta;
    private exames: Array<Resposta>;

    public constructor(resposta: Resposta, peso: Peso) {
        this.resposta = resposta;
        this.peso = peso;
        this.exames = [];
    }

    public add(exame: Resposta): void {
        this.exames.push(exame);
    }

    private calcularNota(exame: Resposta): number {
        let notaFinal = 0;
        for (let i = 0; i < this.resposta.length; i++) {
            if (exame[i] === this.resposta[i]) {
                notaFinal += this.peso[i];
            }
        }
        return notaFinal;
    }

    private todasNotas(): number[] {
        return this.exames.map(exame => this.calcularNota(exame));
    }

    public media(): number {
        if (this.exames.length === 0) return 0;
        const notas = this.todasNotas();
        
        const soma = notas.reduce((acumulador, atual) => acumulador + atual, 0);
        return soma / notas.length;
    }

    public minimo(quantidade: number = 1): number[] {
        const notas = this.todasNotas().sort((a, b) => a - b);
        return notas.slice(0, quantidade);
    }

    public maximo(quantidade: number = 1): number[] {
        const notas = this.todasNotas().sort((a, b) => b - a);
        return notas.slice(0, quantidade);
    }

    public menorQue(limite: number): number[] {
        return this.todasNotas().filter(nota => nota < limite);
    }

    public maiorQue(limite: number): number[] {
        return this.todasNotas().filter(nota => nota > limite);
    }
}

/* TESTE DE VALIDAÇÃO DA AVALIAÇÃO

const gabaritoProva: Resposta = ["a", "b", "a", "c", "d"];
const pesosProva: Peso = [2, 2, 2, 2, 2];

const sistemaDeAvaliacao = new Exame(gabaritoProva, pesosProva);

const respostasDoAluno: Resposta = ["a", "b", "b", "b", "b"];

sistemaDeAvaliacao.add(respostasDoAluno);

const notaDoAluno = sistemaDeAvaliacao.maximo(1)[0];

console.log(`A nota final do aluno é: ${notaDoAluno.toFixed(1)}`);
*/


/* TESTE COMPLETO DA AVALIAÇÃO 

const gabaritoProva: Resposta = ["a", "b", "a", "c", "d"];
const pesosProva: Peso = [2, 2, 2, 2, 2]; // Nota máxima = 10

const sistemaDeAvaliacao = new Exame(gabaritoProva, pesosProva);

const aluno1: Resposta = ["a", "b", "b", "b", "b"];
const aluno2: Resposta = ["a", "b", "a", "c", "d"];
const aluno3: Resposta = ["c", "c", "b", "a", "a"];
const aluno4: Resposta = ["a", "b", "c", "c", "d"];

sistemaDeAvaliacao.add(aluno1);
sistemaDeAvaliacao.add(aluno2);
sistemaDeAvaliacao.add(aluno3);
sistemaDeAvaliacao.add(aluno4);

console.log("=== RESULTADOS DA TURMA ===");

console.log(`Média da turma: ${sistemaDeAvaliacao.media().toFixed(1)}`);

console.log(`As 2 maiores notas: ${sistemaDeAvaliacao.maximo(2).join(", ")}`);

console.log(`As 2 menores notas: ${sistemaDeAvaliacao.minimo(2).join(", ")}`);

console.log(`Notas abaixo de 6.0: ${sistemaDeAvaliacao.menorQue(6).join(", ")}`);

console.log(`Notas acima de 7.0: ${sistemaDeAvaliacao.maiorQue(7).join(", ")}`);
*/