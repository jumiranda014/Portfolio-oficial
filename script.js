
const alunosIniciais = [
    { nome: "Ana Silva", email: "ana@email.com", matricula: "2026001", turma: "2EM A" },
    { nome: "Pedro Santos", email: "pedro@email.com", matricula: "2026002", turma: "2EM A" },
    { nome: "Maria Oliveira", email: "maria@email.com", matricula: "2026003", turma: "2EM A" },
    { nome: "Lucas Costa", email: "lucas@email.com", matricula: "2026004", turma: "2EM B" },
    { nome: "Julia Martins", email: "julia@email.com", matricula: "2026005", turma: "2EM B" }
];

if (localStorage.getItem("alunos") === null) {
    localStorage.setItem("alunos", JSON.stringify(alunosIniciais));
}

function obterAlunos() {
    return JSON.parse(localStorage.getItem("alunos")) || [];
}

// Cadastro de alunos
const formularioCadastro = document.querySelector("#formCadastro");

if (formularioCadastro) {
    formularioCadastro.addEventListener("submit", function(event) {
        event.preventDefault();

        const alunos = obterAlunos();

        const novoAluno = {
            nome: document.querySelector("#nome").value.trim(),
            email: document.querySelector("#email").value.trim(),
            matricula: document.querySelector("#matricula").value.trim(),
            turma: document.querySelector("#turma").value
        };

        if (alunos.some(aluno => aluno.matricula === novoAluno.matricula)) {
            alert("Essa matrícula já está cadastrada!");
            return;
        }

        alunos.push(novoAluno);

        localStorage.setItem("alunos", JSON.stringify(alunos));

        alert("Aluno cadastrado com sucesso!");

        formularioCadastro.reset();

        window.location.href = "alunos.html";
    });
}

// Listagem de alunos
const tabelaAlunos = document.querySelector("#listaAlunos");

if (tabelaAlunos) {
    const alunos = obterAlunos();

    alunos.forEach(aluno => {
        const linha = document.createElement("tr");

        [aluno.nome, aluno.email, aluno.matricula, aluno.turma]
            .forEach(valor => {
                const coluna = document.createElement("td");
                coluna.textContent = valor;
                linha.appendChild(coluna);
            });

        tabelaAlunos.appendChild(linha);
    });
}

// Listagem de turmas
const listaTurmas = document.querySelector("#listaTurmas");

if (listaTurmas) {
    const alunos = obterAlunos();
    const turmas = ["2EM A", "2EM B"];

    turmas.forEach(turma => {
        const quantidade = alunos.filter(aluno => aluno.turma === turma).length;

        const card = document.createElement("div");
        card.className = "card";

        const titulo = document.createElement("h3");
        titulo.textContent = turma;

        const descricao = document.createElement("p");
        descricao.textContent = quantidade + " aluno(s) cadastrado(s)";

        const link = document.createElement("a");
        link.href = "alunos.html";
        link.textContent = "Ver alunos";

        card.append(titulo, descricao, link);
        listaTurmas.appendChild(card);
    });
}

// Resumo da página inicial
const totalAlunos = document.querySelector("#totalAlunos");
const totalTurmas = document.querySelector("#totalTurmas");

if (totalAlunos && totalTurmas) {
    const alunos = obterAlunos();

    totalAlunos.textContent = alunos.length;
    totalTurmas.textContent = 2;
}

// Login demonstrativo
const formularioLogin = document.querySelector("#formLogin");

if (formularioLogin) {
    formularioLogin.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.querySelector("#email").value;
        const senha = document.querySelector("#senha").value;

        if (email === "admin@email.com" && senha === "123456") {
            localStorage.setItem("usuarioLogado", "true");

            alert("Login realizado com sucesso!");

            window.location.href = "index.html";
        } else {
            alert("E-mail ou senha inválidos!");
        }
    });
}
