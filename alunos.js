const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "login.html";
}

const API = "http://localhost:3000";

const tbody = document.getElementById("tbody");
const pesquisa = document.getElementById("pesquisa");

let alunos = [];

async function carregarAlunos() {

    try {

        const response = await fetch(`${API}/adm/alunos`, {

            headers: {
                Authorization: `Bearer ${token}`
            }

        });

        alunos = await response.json();

        renderizarTabela(alunos);

    } catch (err) {

        console.log(err);

        alert("Erro ao carregar alunos.");

    }

}

function renderizarTabela(lista) {

    tbody.innerHTML = "";

    if (lista.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="4" style="text-align:center;">
                    Nenhum aluno encontrado.
                </td>
            </tr>
        `;

        return;

    }

    lista.forEach(aluno => {

        tbody.innerHTML += `

            <tr>

                <td>${aluno.nome}</td>

                <td>${aluno.email}</td>

                <td>${aluno.matricula}</td>

                <td>${aluno.curso}</td>

            </tr>

        `;

    });

}

pesquisa.addEventListener("input", () => {

    const valor = pesquisa.value.toLowerCase();

    const filtrados = alunos.filter(aluno =>

        aluno.nome.toLowerCase().includes(valor) ||

        aluno.email.toLowerCase().includes(valor) ||

        aluno.matricula.toLowerCase().includes(valor) ||

        aluno.curso.toLowerCase().includes(valor)

    );

    renderizarTabela(filtrados);

});

document.getElementById("logout").addEventListener("click", () => {

    localStorage.removeItem("token");

    window.location.href = "login.html";

});

carregarAlunos();