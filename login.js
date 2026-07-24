const password = document.getElementById("password");
const toggle = document.getElementById("togglePassword");

toggle.addEventListener("click", () => {

    if(password.type === "password"){

        password.type = "text";
        toggle.textContent = "🙈";

    }else{

        password.type = "password";
        toggle.textContent = "👁";

    }

});

document.getElementById("loginForm").addEventListener("submit", function(e){

    e.preventDefault();

    const email = document.getElementById("email").value;
    const senha = password.value;

    if(email === "" || senha === ""){

        alert("Preencha todos os campos.");
        return;

    }

    alert("Login realizado com sucesso!");

});