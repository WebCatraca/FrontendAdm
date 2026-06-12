const token = localStorage.getItem("token");

if (!token) {

    window.location.href = "login.html";

}

const API = "http://localhost:3000";

const form = document.getElementById("formCadastro");

const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const nome = document.getElementById("nome").value;

    const email = document.getElementById("email").value;

    const curso = document.getElementById("curso").value;

    const password = document.getElementById("password").value;

    try{

        const response = await fetch(`${API}/adm/cadastroAluno`,{

            method:"POST",

            headers:{

                "Content-Type":"application/json",

                Authorization:`Bearer ${token}`

            },

            body:JSON.stringify({

                nome,

                email,

                curso,

                password

            })

        });

        const data = await response.json();

        mensagem.textContent = data.mensagem;

        mensagem.style.color="green";

        form.reset();

    }

    catch(err){

        mensagem.textContent="Erro ao cadastrar aluno.";

        mensagem.style.color="red";

    }

});

document.getElementById("logout").onclick=()=>{

    localStorage.removeItem("token");

    window.location.href="login.html";

}