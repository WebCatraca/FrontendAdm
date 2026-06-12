const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "login.html";
}

const API = "http://localhost:3000";

const totalAlunos = document.getElementById("totalAlunos");
const entradas = document.getElementById("entradas");
const saidas = document.getElementById("saidas");
const presentes = document.getElementById("presentes");
const tbody = document.getElementById("tbody");

async function carregarDashboard() {

    try {

        // ===========================
        // BUSCAR ALUNOS
        // ===========================

        const responseAlunos = await fetch(`${API}/adm/alunos`, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        const alunos = await responseAlunos.json();

        totalAlunos.textContent = alunos.length;

        // ===========================
        // BUSCAR LOGS
        // ===========================

        const responseLogs = await fetch(`${API}/adm/logs`, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        const logs = await responseLogs.json();

        tbody.innerHTML = "";

        let qtdEntradas = 0;
        let qtdSaidas = 0;

        logs.forEach(log => {

            if (log.tipo === "ENTRADA") {

                qtdEntradas++;

            } else {

                qtdSaidas++;

            }

            tbody.innerHTML += `

                <tr>

                    <td>${log.nome}</td>

                    <td>${log.matricula}</td>

                    <td>

                        ${log.tipo === "ENTRADA"

                            ? "<span style='color:green;font-weight:bold;'>🟢 Entrada</span>"

                            : "<span style='color:red;font-weight:bold;'>🔴 Saída</span>"
                        }

                    </td>

                    <td>

                        ${new Date(log.dataHora).toLocaleString("pt-BR")}

                    </td>

                </tr>

            `;

        });

        entradas.textContent = qtdEntradas;

        saidas.textContent = qtdSaidas;

        presentes.textContent = qtdEntradas - qtdSaidas;

    }

    catch (err) {

        console.log(err);

    }

}

carregarDashboard();

document.getElementById("logout").addEventListener("click", () => {

    localStorage.removeItem("token");

    window.location.href = "login.html";

});