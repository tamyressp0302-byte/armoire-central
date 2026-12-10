
(() => {

    "use strict";

    /* ==========================================
       ARMOIRE CENTRAL
       CENTRAL DE ATENDIMENTO
    ========================================== */

    const SUPABASE_URL =
        "https://wcuutgmwlipshdpqxbim.supabase.co";

    const SUPABASE_KEY =
        "sb_publishable_sbX0g8RVoczkFCE4rRtrzQ_n7xvWHL1";

    const $ = id => document.getElementById(id);

    let sb = null;

    let enviando = false;


    /* ==========================================
       1. CONEXÃO COM SUPABASE
    ========================================== */

    function obterSupabase() {

        if (sb) return sb;

        if (window.armoireSupabase?.auth) {

            sb = window.armoireSupabase;

            return sb;

        }

        if (!window.supabase?.createClient) {

            throw new Error(
                "O serviço de atendimento está indisponível."
            );

        }

        sb = window.supabase.createClient(

            SUPABASE_URL,

            SUPABASE_KEY

        );

        return sb;

    }


    /* ==========================================
       2. MENU HAMBÚRGUER
    ========================================== */

    function configurarMenu() {

        const abrir = $("abrirMenu");

        const fechar = $("fecharMenu");

        const menu = $("menuLateral");

        const overlay = $("menuOverlay");

        if (!abrir || !fechar || !menu || !overlay) {

            return;

        }


        function abrirMenu() {

            menu.classList.add("aberto");

            overlay.classList.add("ativo");

            document.body.classList.add("menu-aberto");

            menu.removeAttribute("inert");

            menu.setAttribute("aria-hidden", "false");

            abrir.setAttribute("aria-expanded", "true");

            window.armoireDialogos?.abrir(menu, {

                nome: "Menu principal",

                fechar: fecharMenu,

                inicial: fechar,

                origem: abrir,

                externos: [overlay]

            });

            fechar.focus();

        }


        function fecharMenu() {

            menu.classList.remove("aberto");

            overlay.classList.remove("ativo");

            document.body.classList.remove("menu-aberto");

            abrir.setAttribute("aria-expanded", "false");

            window.armoireDialogos?.fechar(menu);

            abrir.focus();

            menu.setAttribute("inert", "");

            menu.setAttribute("aria-hidden", "true");

        }


        abrir.addEventListener("click", abrirMenu);

        fechar.addEventListener("click", fecharMenu);

        overlay.addEventListener("click", fecharMenu);


        menu.addEventListener("click", evento => {

            if (evento.target.closest("a")) {

                fecharMenu();

            }

        });


        document.addEventListener("keydown", evento => {

            if (

                evento.key === "Escape" &&

                menu.classList.contains("aberto")

            ) {

                fecharMenu();

            }

        });

    }


    /* ==========================================
       3. CONTADOR DE CARACTERES
    ========================================== */

    function atualizarContador() {

        const mensagem = $("contactMessage");

        const contador = $("contactCounter");

        if (!mensagem || !contador) return;

        contador.textContent =

            `${mensagem.value.length} / 1500`;

    }


    /* ==========================================
       4. NOTIFICAÇÕES PERSONALIZADAS
    ========================================== */

    function mostrarFeedback(texto, tipo = "sucesso") {

        const feedback = $("contactFeedback");

        if (!feedback) return;

        feedback.replaceChildren();

        feedback.dataset.type = tipo;

        const icone = document.createElement("i");

        icone.className = tipo === "erro"

            ? "fa-solid fa-circle-exclamation"

            : "fa-regular fa-circle-check";

        icone.setAttribute("aria-hidden", "true");

        const mensagem = document.createElement("span");

        mensagem.textContent = texto;

        feedback.append(icone, mensagem);

        feedback.hidden = false;

    }


    function limparFeedback() {

        const feedback = $("contactFeedback");

        if (!feedback) return;

        feedback.hidden = true;

        feedback.replaceChildren();

    }


    /* ==========================================
       5. PREENCHER DADOS DO USUÁRIO
    ========================================== */

    async function preencherUsuario() {

        try {

            const cliente = obterSupabase();

            const { data, error } =

                await cliente.auth.getUser();

            if (error || !data?.user) return;

            const usuario = data.user;

            const nome = $("contactName");

            const email = $("contactEmail");

            const metadados =

                usuario.user_metadata || {};

            if (nome && !nome.value.trim()) {

                nome.value =

                    metadados.full_name ||

                    metadados.nome ||

                    "";

            }

            if (email && !email.value.trim()) {

                email.value = usuario.email || "";

            }

        } catch (erro) {

            console.warn(

                "Armoire: não foi possível preencher o perfil.",

                erro

            );

        }

    }


    /* ==========================================
       6. VALIDAR FORMULÁRIO
    ========================================== */

    function obterDadosFormulario() {

        const nome = $("contactName").value.trim();

        const email = $("contactEmail").value.trim();

        const assunto = $("contactSubject").value;

        const mensagem = $("contactMessage").value.trim();

        const consentimento = $("contactConsent").checked;


        const assuntosPermitidos = [

            "Produtos e tamanhos",

            "Pedidos e entregas",

            "Minha conta",

            "MY ARMOIRE",

            "Problemas técnicos",

            "Sugestões",

            "Outros"

        ];


        if (nome.length < 2 || nome.length > 120) {

            throw new Error(

                "Informe um nome válido."

            );

        }


        if (

            email.length > 254 ||

            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

        ) {

            throw new Error(

                "Informe um endereço de e-mail válido."

            );

        }


        if (!assuntosPermitidos.includes(assunto)) {

            throw new Error(

                "Selecione o assunto da sua mensagem."

            );

        }


        if (mensagem.length < 10) {

            throw new Error(

                "Escreva uma mensagem com pelo menos 10 caracteres."

            );

        }


        if (mensagem.length > 1500) {

            throw new Error(

                "Sua mensagem excedeu o limite de caracteres."

            );

        }


        if (!consentimento) {

            throw new Error(

                "Autorize a utilização dos dados para o atendimento."

            );

        }


        return {

            nome,

            email,

            assunto,

            mensagem,

            consentimento

        };

    }


    /* ==========================================
       7. ENVIAR MENSAGEM AO SUPABASE
    ========================================== */

    async function enviarMensagem(evento) {

        evento.preventDefault();

        if (enviando) return;

        limparFeedback();

        const formulario = $("contactForm");

        const botao = $("contactSubmit");

        const textoBotao = $("contactSubmitText");

        if (!formulario.reportValidity()) return;

        let dados;


        try {

            dados = obterDadosFormulario();

        } catch (erro) {

            mostrarFeedback(erro.message, "erro");

            return;

        }


        enviando = true;

        botao.disabled = true;

        textoBotao.textContent = "ENVIANDO...";

        formulario.setAttribute("aria-busy", "true");


        try {

            const cliente = obterSupabase();

            const { error } = await cliente

                .from("mensagens_contato")

                .insert({

                    nome: dados.nome,

                    email: dados.email,

                    assunto: dados.assunto,

                    mensagem: dados.mensagem,

                    consentimento: dados.consentimento

                });


            if (error) {

                throw error;

            }


            formulario.reset();

            atualizarContador();

            mostrarFeedback(

                "Sua mensagem foi registrada com sucesso! " +

                "Agradecemos por entrar em contato com a Armoire Central."

            );

            preencherUsuario();


        } catch (erro) {

            console.error(

                "Armoire: erro ao enviar mensagem:",

                erro

            );

            mostrarFeedback(

                "Não foi possível enviar sua mensagem. " +

                "Verifique sua conexão e tente novamente.",

                "erro"

            );


        } finally {

            enviando = false;

            botao.disabled = false;

            textoBotao.textContent = "ENVIAR MENSAGEM";

            formulario.removeAttribute("aria-busy");

        }

    }


    /* ==========================================
       8. PERGUNTAS FREQUENTES
    ========================================== */

    function configurarPerguntas() {

        const secao = document.querySelector(".contact-faq");

        if (secao) {

            secao.id = "contactFaq";

        }

        const perguntas = document.querySelectorAll(

            ".contact-faq-item"

        );


        perguntas.forEach(pergunta => {

            pergunta.addEventListener("toggle", () => {

                if (!pergunta.open) return;

                perguntas.forEach(outra => {

                    if (outra !== pergunta && outra.open) {

                        outra.open = false;

                    }

                });

            });

        });

    }


    /* ==========================================
       9. INICIALIZAÇÃO
    ========================================== */

    function inicializar() {

        configurarMenu();

        configurarPerguntas();

        atualizarContador();

        preencherUsuario();


        $("contactMessage")?.addEventListener(

            "input",

            atualizarContador

        );


        $("contactForm")?.addEventListener(

            "submit",

            enviarMensagem

        );


        $("contactForm")?.addEventListener(

            "input",

            limparFeedback

        );

    }


    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            inicializar,

            { once: true }

        );

    } else {

        inicializar();

    }

})();
