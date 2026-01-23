const displayResultado = document.getElementById("resultado");
const displayHistorico = document.getElementById("historico");
const botoes = document.querySelectorAll("button");

    let historico = "";
    let operacaoAtual = "";

    botoes.forEach(btn => {
        btn.addEventListener("click", () => {
            const valor = btn.textContent;
            const op = btn.dataset.op;

            if (op === "AC") {
                historico = "";
                operacaoAtual = "";
                displayResultado.textContent = "0";
                displayHistorico.textContent = "";
            } else if (op === "DEL") {
                operacaoAtual = operacaoAtual.slice(0, -1);
                displayResultado.textContent = operacaoAtual || "0";
            } else if (op === "=") {
                try {
                    const resultado = eval(operacaoAtual);
                    displayResultado.textContent = operacaoAtual + " =";
                    displayHistorico.textContent = resultado;
                    operacaoAtual = resultado.toString();
                } catch {
                    displayResultado.textContent = "Erro";
                } 
            } else if (op) {
                operacaoAtual += op;
                displayResultado.textContent = operacaoAtual;
            } else {
                operacaoAtual += valor;
                displayResultado.textContent = operacaoAtual;
            }   
        });
    });
