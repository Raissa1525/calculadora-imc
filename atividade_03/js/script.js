const form = document.getElementById("formPessoa");
const listaPessoas = document.getElementById("listaPessoas");

// Calcular idade
function calcularIdade(dataNascimento) {
    const hoje = new Date();
    const nascimento = new Date(dataNascimento);

    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mes = hoje.getMonth() - nascimento.getMonth();

    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
        idade--;
    }

    return idade;
}

// Calcular IMC
function calcularIMC(peso, altura) {
    return (peso / (altura * altura)).toFixed(1);
}

// Classificar IMC
function classificarIMC(imc) {
    if (imc < 18.5) {
        return "Abaixo do peso";
    } else if (imc < 25) {
        return "Peso normal";
    } else if (imc < 30) {
        return "Sobrepeso";
    } else if (imc < 35) {
        return "Obesidade grau I";
    } else if (imc < 40) {
        return "Obesidade grau II";
    } else {
        return "Obesidade grau III";
    }
}

// Classe CSS para cor
function classeSituacao(imc) {
    if (imc < 18.5) return "abaixo";
    if (imc < 25) return "normal";
    if (imc < 30) return "sobrepeso";
    return "obesidade";
}

// Evento principal
form.addEventListener("submit", function(event) {
    event.preventDefault();

    // Captura de dados
    const nome = document.getElementById("nome").value.trim();
    const sexoSelecionado = document.querySelector('input[name="sexo"]:checked');
    const dataNascimento = document.getElementById("dataNascimento").value;
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    // Validações
    if (!nome || !dataNascimento || !peso || !altura) {
        alert("Preencha todos os campos.");
        return;
    }

    if (!sexoSelecionado) {
        alert("Selecione o sexo.");
        return;
    }

    if (peso <= 0 || altura <= 0) {
        alert("Peso e altura devem ser maiores que zero.");
        return;
    }

    const sexo = sexoSelecionado.value;

    // Processamento
    const idade = calcularIdade(dataNascimento);
    const imc = parseFloat(calcularIMC(peso, altura));
    const situacao = classificarIMC(imc);
    const classe = classeSituacao(imc);

    // Criar elemento
    const pessoaDiv = document.createElement("div");
    pessoaDiv.classList.add("pessoa", classe);

    pessoaDiv.innerHTML = `
        <p><strong>Nome:</strong> ${nome}</p>
        <p><strong>Sexo:</strong> ${sexo}</p>
        <p><strong>Idade:</strong> ${idade} anos</p>
        <p><strong>Peso:</strong> ${peso.toFixed(1)} kg</p>
        <p><strong>Altura:</strong> ${altura.toFixed(2)} m</p>
        <p><strong>IMC:</strong> ${imc}</p>
        <p><strong>Situação:</strong> ${situacao}</p>
        <button class="remover">Excluir</button>
    `;

    // Evento de exclusão
    pessoaDiv.querySelector(".remover").addEventListener("click", function() {
        pessoaDiv.remove();
    });

    // Adicionar à lista
    listaPessoas.appendChild(pessoaDiv);

    // Resetar formulário
    form.reset();
});