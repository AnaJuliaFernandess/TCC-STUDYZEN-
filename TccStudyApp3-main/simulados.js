class Simulados {
    constructor() {
        this.questoesPorSimulado = 20;
        this.tempoLimite = 30 * 60; // 30 minutos
    }

    gerarSimulado() {
        const todasQuestoes = [];

        // Carrega todas as questões do dados.js
        exercicios.forEach(categoria => {
            categoria.questoes.forEach(questao => {
                todasQuestoes.push({
                    ...questao,
                    categoria: categoria.titulo
                });
            });
        });

        // Embaralhar as questões
        const questoesEmbaralhadas = todasQuestoes.sort(() => Math.random() - 0.5);

        // Seleciona as primeiras 20
        return questoesEmbaralhadas.slice(0, this.questoesPorSimulado);
    }

    iniciarSimulado() {
        const simulado = this.gerarSimulado();

        // Armazena no localStorage
        localStorage.setItem("simuladoAtual", JSON.stringify(simulado));
        localStorage.setItem("inicioSimulado", new Date().toISOString());

        // Redireciona
        window.location.href = "simulado.html";
    }

    finalizarSimulado(respostas) {
        const simulado = JSON.parse(localStorage.getItem("simuladoAtual"));
        let acertos = 0;

        // Contar acertos
        respostas.forEach((resposta, index) => {
            if (resposta === simulado[index].correta) {
                acertos++;
            }
        });

        // Pontuação interna apenas para exibir no alerta
        const pontuacaoFinal = Math.round((acertos / simulado.length) * 1000);

        const resultado = {
            data: new Date().toISOString(),
            acertos: acertos,
            total: simulado.length,
            pontuacao: pontuacaoFinal,
            tempo: this.calcularTempoDecorrido()
        };

        // Salvar histórico
        const historico = JSON.parse(localStorage.getItem("historicoSimulados")) || [];
        historico.push(resultado);
        localStorage.setItem("historicoSimulados", JSON.stringify(historico));

        // Exibir alerta final
        alert(
            `Simulado Finalizado!\n\n` +
            `✔ Acertos: ${resultado.acertos} de ${resultado.total}\n` +
            `⭐ Pontuação: ${resultado.pontuacao}\n` +
            `⏱ Tempo: ${resultado.tempo} segundos`
        );

        // Retorna automaticamente para a página de simulados
        window.location.href = "sim.html";

        return resultado;
    }

    calcularTempoDecorrido() {
        const inicio = new Date(localStorage.getItem("inicioSimulado"));
        const fim = new Date();

        return Math.round((fim - inicio) / 1000); // segundos
    }
}

// Objeto global que você usa nas páginas
const simulados = new Simulados();