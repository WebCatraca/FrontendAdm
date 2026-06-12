const form = document.getElementById("loginForm");

const responseText = document.getElementById("response");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("email").value;

    const password = document.getElementById("password").value;

    try {

        const response = await fetch("http://localhost:3000/adm/login", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                email,

                password

            })

        });

        const data = await response.json();

        if (response.ok) {

            localStorage.setItem("token", data.token);

            responseText.style.color = "#16a34a";

            responseText.textContent = data.mensagem;

            setTimeout(() => {

                window.location.href = "dashboard.html";

            }, 1000);

        } else {

            responseText.style.color = "#dc2626";

            responseText.textContent = data.mensagem;

        }

    } catch (err) {

        responseText.style.color = "#dc2626";

        responseText.textContent = "Erro ao conectar com o servidor.";

        console.log(err);

    }

});