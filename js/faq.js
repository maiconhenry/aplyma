
const botoes = document.querySelectorAll(".pergunta");


        botoes.forEach((botao) => {

        // 3. Escute o clique
        botao.addEventListener("click", () => {

            
            const item = botao.closest(".item");

            
            const estaAberto = item.classList.toggle("aberto");

            
            botao.setAttribute("aria-expanded", estaAberto);
        });
        });