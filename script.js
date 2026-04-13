const formulario = document.querySelector('#meu-formulario');

function validarFormulario(event) {
    event.preventDefault(); 

    const nome = document.querySelector('#nome').value;
    const email = document.querySelector('#email').value;
    const msg = document.querySelector('#msg').value;

    if (nome === "" || email === "" || msg === "") {
        alert("Por favor, preencha todos os campos antes de enviar.");
    } else {
        alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`);
        formulario.reset(); 
    }
}

formulario.addEventListener('submit', validarFormulario);

const btnTema = document.querySelector('#btn-tema');
const body = document.body;

function alternarTema() {
    body.classList.toggle('dark-theme');
    
    // Altera o texto do botão conforme o tema
    if (body.classList.contains('dark-theme')) {
        btnTema.innerText = "Claro";
    } else {
        btnTema.innerText = "Escuro";
    }
}

btnTema.addEventListener('click', alternarTema);

const meusProjetos = [
    {
        titulo: "Projeto 01 - Controle de Gastos",
        descricao: "Sistema básico para registrar despesas e receitas, exibindo um resumo do saldo atual e permitindo filtros por categoria ou período.",
        link: "https://github.com/liliamoura"
    },
    {
        titulo: "Projeto 02 - Gerador de Senhas",
        descricao: "Ferramenta que cria senhas seguras com base em critérios definidos pelo usuário, como tamanho e uso de caracteres especiais.",
        link: "https://github.com/liliamoura"
    },
    {
        titulo: "Projeto 03 - Quiz Interativo",
        descricao: "Sistema de perguntas e respostas onde o usuário pode testar seus conhecimentos, recebendo uma pontuação ao final.",
        link: "https://github.com/liliamoura"
    }
];

function renderizarProjetos() {
    const container = document.querySelector('.projetos-container');
    
    container.innerHTML = "";

    meusProjetos.forEach(projeto => {
        const cardHTML = `
            <article class="card-projeto">
                <h3>${projeto.titulo}</h3>
                <p>${projeto.descricao}</p>
                <a href="${projeto.link}" target="_blank">Ver no GitHub</a>
            </article>
        `;
        container.innerHTML += cardHTML;
    });
}

renderizarProjetos();