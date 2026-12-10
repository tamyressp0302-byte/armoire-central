
(() => {
    'use strict';

    /* ==========================================
       ARMOIRE CENTRAL
       SISTEMA DE AUTENTICAÇÃO E MINHA CONTA
    ========================================== */


    // ==========================================
    // 1. CONFIGURAÇÃO DO SUPABASE
    // ==========================================

    if (document.getElementById('ac-overlay')) return;
    const sb = window.armoireServico?.cliente();
    const executar = window.armoireServico.executar;
    let sessaoCarregada = false;
    let erroSessao = '';
    let versaoSessao = 0;


    // ==========================================
    // 2. INTERFACE HTML
    // ==========================================

    const markup = `
        <!-- FUNDO ESCURECIDO -->

        <div
            id="ac-overlay"
            class="ac-overlay"
            aria-hidden="true">
        </div>


        <!-- LOGIN E CADASTRO -->

        <section
            id="ac-modal"
            class="ac-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ac-heading"
            aria-hidden="true"
            inert>

            <button
                class="ac-close"
                type="button"
                data-ac-close
                aria-label="Fechar">
                ×
            </button>

            <div class="ac-eyebrow">
                ARMOIRE CENTRAL
            </div>

            <h2 id="ac-heading">
                Entrar
            </h2>

            <p class="ac-description">
                Sua experiência Armoire começa aqui.
            </p>

            <form id="ac-form" novalidate>

                <div id="ac-name-wrap" hidden>

                    <label for="ac-name">
                        Nome completo
                    </label>

                    <input
                        id="ac-name"
                        type="text"
                        autocomplete="name"
                        minlength="2">

                </div>

                <label for="ac-email">
                    E-mail
                </label>

                <input
                    id="ac-email"
                    type="email"
                    autocomplete="email"
                    required>

                <label for="ac-password">
                    Senha
                </label>

                <input
                    id="ac-password"
                    type="password"
                    autocomplete="current-password"
                    minlength="6"
                    required>

                <div id="ac-confirm-wrap" hidden>

                    <label for="ac-confirm">
                        Confirme a senha
                    </label>

                    <input
                        id="ac-confirm"
                        type="password"
                        autocomplete="new-password">

                </div>

                <p
                    id="ac-message"
                    class="ac-message"
                    role="status"
                    aria-live="polite">
                </p>

                <button
                    id="ac-submit"
                    class="ac-primary"
                    type="submit">
                    Entrar
                </button>

            </form>

            <button
                id="ac-switch"
                class="ac-switch"
                type="button">
                Não tem uma conta? Cadastre-se
            </button>

        </section>


        <!-- PAINEL MINHA CONTA -->

        <aside
            id="ac-drawer"
            class="ac-drawer"
            aria-label="Minha conta"
            aria-hidden="true"
            inert>

            <div class="ac-drawer-top">

                <span>
                    ARMOIRE CENTRAL
                </span>

                <button
                    type="button"
                    data-ac-close
                    aria-label="Fechar">
                    ×
                </button>

            </div>


            <!-- PÁGINA PRINCIPAL DA CONTA -->

            <div id="ac-account-home">

                <div class="ac-profile">

                    <div
                        class="ac-avatar"
                        id="ac-avatar"
                        aria-label="Inicial do nome do usuário">
                        A
                    </div>

                    <div class="ac-profile-info">

                        <span class="ac-profile-label">
                            MINHA CONTA
                        </span>

                        <h2 id="ac-welcome">
                            Bem-vindo à Armoire.
                        </h2>

                        <p id="ac-user-email"></p>

                    </div>

                </div>


                <!-- MENU DA CONTA -->

                <nav
                    class="ac-account-menu"
                    aria-label="Opções da minha conta">

                    <button
                        type="button"
                        data-ac-section="pedidos">

                        <i
                            class="fa-solid fa-box"
                            aria-hidden="true"></i>

                        <span>
                            Meus pedidos (demonstração)
                        </span>

                        <i
                            class="fa-solid fa-chevron-right"
                            aria-hidden="true"></i>

                    </button>


                    <button
                        type="button"
                        data-ac-section="favoritos">

                        <i
                            class="fa-regular fa-heart"
                            aria-hidden="true"></i>

                        <span>
                            Meus favoritos
                        </span>

                        <i
                            class="fa-solid fa-chevron-right"
                            aria-hidden="true"></i>

                    </button>


                    <button
                        type="button"
                        data-ac-section="enderecos">

                        <i
                            class="fa-solid fa-location-dot"
                            aria-hidden="true"></i>

                        <span>
                            Meus endereços
                        </span>

                        <i
                            class="fa-solid fa-chevron-right"
                            aria-hidden="true"></i>

                    </button>


                    <button
                        type="button"
                        data-ac-section="guarda-roupa">

                        <i
                            class="fa-solid fa-shirt"
                            aria-hidden="true"></i>

                        <span>
                            Meu guarda-roupa
                        </span>

                        <i
                            class="fa-solid fa-chevron-right"
                            aria-hidden="true"></i>

                    </button>


                    <button
                        type="button"
                        data-ac-section="configuracoes">

                        <i
                            class="fa-solid fa-gear"
                            aria-hidden="true"></i>

                        <span>
                            Configurações
                        </span>

                        <i
                            class="fa-solid fa-chevron-right"
                            aria-hidden="true"></i>

                    </button>

                </nav>


                <!-- EXPLORAR PRODUTOS -->

                <a
                    class="ac-explore"
                    href="produtos.html">

                    EXPLORAR COLEÇÃO

                    <i
                        class="fa-solid fa-arrow-up-right-from-square"
                        aria-hidden="true"></i>

                </a>


                <!-- LOGOUT -->

                <button
                    id="ac-logout"
                    type="button"
                    class="ac-primary">
                    Sair da conta
                </button>

            </div>


            <!-- PÁGINAS INTERNAS DA CONTA -->

            <div
                id="ac-account-detail"
                hidden>

                <button
                    id="ac-account-back"
                    type="button"
                    class="ac-back">

                    <i
                        class="fa-solid fa-arrow-left"
                        aria-hidden="true"></i>

                    Voltar para minha conta

                </button>

                <h2 id="ac-detail-title"></h2>

                <div id="ac-detail-content"></div>

            </div>

        </aside>


        <!-- NOTIFICAÇÕES -->

        <div
            id="ac-toast"
            class="ac-toast"
            role="status"
            aria-live="polite">
        </div>
    `;


    // ==========================================
    // 3. INSERIR INTERFACE NA PÁGINA
    // ==========================================

    document.body.insertAdjacentHTML(
        'beforeend',
        markup
    );

    const $ = (id) => document.getElementById(id);

    const overlay = $('ac-overlay');
    const modal = $('ac-modal');
    const drawer = $('ac-drawer');
    const form = $('ac-form');

    let mode = 'login';
    let session = null;
    let busy = false;
    let lastFocus = null;
    let toastTimer;


    // ==========================================
    // 4. NOTIFICAÇÕES
    // ==========================================

    function toast(texto) {
        const elemento = $('ac-toast');

        elemento.textContent = texto;
        elemento.classList.add('show');

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            elemento.classList.remove('show');
        }, 4500);
    }

    function message(texto, erro = false) {
        const elemento = $('ac-message');

        elemento.textContent = texto;
        elemento.classList.toggle('error', erro);
    }


    // ==========================================
    // 5. ABRIR E FECHAR PAINÉIS
    // ==========================================

    function close() {
        const focoAnterior = lastFocus;

        overlay.classList.remove('open');
        modal.classList.remove('open');
        drawer.classList.remove('open');

        overlay.setAttribute('aria-hidden', 'true');
        modal.setAttribute('aria-hidden', 'true');
        drawer.setAttribute('aria-hidden', 'true');

        modal.inert = true;
        drawer.inert = true;

        document.body.classList.remove('ac-locked');

        window.armoireDialogos?.fechar(modal);
        window.armoireDialogos?.fechar(drawer);
        lastFocus = null;

        focoAnterior?.focus?.();
    }

    function open(tipo) {
        const focoAnterior = document.activeElement;

        close();

        lastFocus = focoAnterior;

        overlay.classList.add('open');
        overlay.setAttribute('aria-hidden', 'false');

        document.body.classList.add('ac-locked');

        const elemento =
            tipo === 'drawer' ? drawer : modal;

        elemento.inert = false;
        elemento.setAttribute('aria-hidden', 'false');

        requestAnimationFrame(() => {
            elemento.classList.add('open');
            window.armoireDialogos?.abrir(elemento, {
                fechar: close, origem: lastFocus, externos: [overlay],
                inicial: tipo === 'drawer' ? drawer.querySelector('[data-ac-close]') : $('ac-email')
            });
        });

        const foco =
            tipo === 'drawer'
                ? drawer.querySelector('[data-ac-close]')
                : $('ac-email');

        foco?.focus();
    }


    // ==========================================
    // 6. ALTERNAR LOGIN E CADASTRO
    // ==========================================

    function setMode(novoModo) {
        mode = novoModo;

        form.reset();
        message('');

        const cadastro = mode === 'signup';

        $('ac-heading').textContent =
            cadastro ? 'Criar conta' : 'Entrar';

        $('ac-name-wrap').hidden = !cadastro;
        $('ac-confirm-wrap').hidden = !cadastro;

        $('ac-name').required = cadastro;
        $('ac-confirm').required = cadastro;

        $('ac-password').autocomplete =
            cadastro ? 'new-password' : 'current-password';

        $('ac-submit').textContent =
            cadastro ? 'Criar minha conta' : 'Entrar';

        $('ac-switch').textContent =
            cadastro
                ? 'Já tem uma conta? Entrar'
                : 'Não tem uma conta? Cadastre-se';

        modal.classList.remove('ac-swap');

        void modal.offsetWidth;

        modal.classList.add('ac-swap');
    }


    // ==========================================
    // 7. ATUALIZAR PERFIL DO USUÁRIO
    // ==========================================

    function updateAccount() {
        const usuario = session?.user;

        if (!usuario) {
            $('ac-welcome').textContent =
                'Bem-vindo à Armoire.';

            $('ac-user-email').textContent = '';
            $('ac-avatar').textContent = 'A';

            return;
        }

        const nome =
            usuario.user_metadata?.full_name ||
            usuario.user_metadata?.nome ||
            usuario.user_metadata?.name ||
            usuario.email?.split('@')[0] ||
            'Cliente';

        const primeiroNome =
            nome.trim().split(/\s+/)[0];

        const inicial =
            primeiroNome.charAt(0).toLocaleUpperCase('pt-BR');

        $('ac-avatar').textContent = inicial || 'A';

        $('ac-welcome').textContent =
            `Olá, ${primeiroNome}!`;

        $('ac-user-email').textContent =
            usuario.email || '';
    }


    // ==========================================
    // 8. RESTAURAR SESSÃO
    // ==========================================

    async function syncSession() {
        const versao = versaoSessao;
        try {
            if (!sb) throw new Error('Serviço de conta indisponível. Tente novamente mais tarde.');
            const { data, error } =
                await executar(sb.auth.getSession());

            if (error) {
                console.warn(
                    'Armoire: erro ao recuperar sessão:',
                    error.message
                );
            }

            if (error) throw error;
            if (versao !== versaoSessao) return;
            session = data?.session || null;
            erroSessao = '';
            updateAccount();
        } catch (erro) {
            if (versao !== versaoSessao) return;
            session = null;
            erroSessao = erro.message || 'Não foi possível verificar sua sessão.';
            updateAccount();
        } finally { sessaoCarregada = true; }
    }


    // ==========================================
    // 9. TRATAMENTO DE ERROS
    // ==========================================

    function tratarErroAutenticacao(erro) {
        switch (erro?.code) {
            case 'user_already_exists':
            case 'email_exists':
            case 'email_address_exists':
                return 'Este e-mail já está em uso.';

            case 'invalid_credentials':
                return 'E-mail ou senha incorretos.';

            case 'email_not_confirmed':
                return 'Confirme seu e-mail antes de entrar.';

            case 'weak_password':
                return 'Escolha uma senha mais segura.';

            case 'over_email_send_rate_limit':
            case 'over_request_rate_limit':
                return 'Muitas tentativas. Aguarde antes de tentar novamente.';

            case 'validation_failed':
            case 'email_address_invalid':
                return 'Informe um endereço de e-mail válido.';

            default:
                return erro?.message ||
                    'Não foi possível concluir. Tente novamente.';
        }
    }


    // ==========================================
    // 10. CADASTRAR USUÁRIO
    // ==========================================

    async function cadastrarUsuario(nome, email, senha) {
        const { data, error } =
            await executar(sb.auth.signUp({
                email: email.trim().toLowerCase(),
                password: senha,

                options: {
                    data: {
                        full_name: nome.trim(),
                        nome: nome.trim()
                    }
                }
            }), true);

        if (error) {
            throw error;
        }

        return data;
    }


    // ==========================================
    // 11. ENTRAR NA CONTA
    // ==========================================

    async function entrarUsuario(email, senha) {
        const { data, error } =
            await executar(sb.auth.signInWithPassword({
                email: email.trim().toLowerCase(),
                password: senha
            }), true);

        if (error) {
            throw error;
        }

        return data;
    }


    // ==========================================
    // 12. VALIDAR FORMULÁRIO
    // ==========================================

    function validarFormulario() {
        const nome = $('ac-name').value.trim();
        const email = $('ac-email').value.trim();
        const senha = $('ac-password').value;
        const confirmacao = $('ac-confirm').value;

        if (!email || !senha) {
            message(
                'Preencha o e-mail e a senha.',
                true
            );

            return null;
        }

        const emailValido =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!emailValido) {
            message(
                'Informe um endereço de e-mail válido.',
                true
            );

            return null;
        }

        if (mode === 'signup') {
            if (nome.length < 2) {
                message(
                    'Informe seu nome completo.',
                    true
                );

                return null;
            }

            if (senha.length < 6) {
                message(
                    'A senha deve ter pelo menos 6 caracteres.',
                    true
                );

                return null;
            }

            if (senha !== confirmacao) {
                message(
                    'As senhas são diferentes. Confira todos os caracteres.',
                    true
                );

                return null;
            }
        }

        return {
            nome,
            email,
            senha
        };
    }


    // ==========================================
    // 13. ENVIAR LOGIN OU CADASTRO
    // ==========================================

    form.addEventListener('submit', async (evento) => {
        evento.preventDefault();

        if (busy) return;
        if (!sb) {
            message('Serviço de conta indisponível. Tente novamente mais tarde.', true);
            return;
        }

        const dados = validarFormulario();

        if (!dados) {
            return;
        }

        busy = true;
        $('ac-submit').disabled = true;

        message('Aguarde...');

        try {
            if (mode === 'signup') {
                const resultado = await cadastrarUsuario(
                    dados.nome,
                    dados.email,
                    dados.senha
                );

                if (!resultado?.user && !resultado?.session?.user) {
                    throw new Error('O serviço não confirmou a solicitação de cadastro.');
                }
                if (resultado?.session?.user) {
                    session = resultado.session;
                    form.reset();

                    updateAccount();
                    close();

                    toast(
                        'Perfil criado com sucesso! Bem-vindo à Armoire.'
                    );

                    voltarMinhaConta();
                    open('drawer');

                } else {
                    message(
                        'Se o endereço puder ser cadastrado, você receberá um e-mail de confirmação.'
                    );

                    toast(
                        'Confira sua caixa de entrada para verificar as próximas etapas.'
                    );
                }

            } else {
                const resultado = await entrarUsuario(
                    dados.email,
                    dados.senha
                );

                if (!resultado?.session?.user) {
                    throw new Error('O serviço não confirmou sua sessão. Tente entrar novamente.');
                }
                session = resultado.session;
                form.reset();

                updateAccount();
                close();

                toast(
                    'Bem-vindo de volta à Armoire!'
                );

                voltarMinhaConta();
                open('drawer');
            }

        } catch (erro) {
            console.error('Armoire Auth:', erro);

            message(
                tratarErroAutenticacao(erro),
                true
            );

        } finally {
            busy = false;
            $('ac-submit').disabled = false;
        }
    });


    // ==========================================
    // 14. NAVEGAÇÃO DA MINHA CONTA
    // ==========================================

    const secoesConta = {
        pedidos: {
            titulo: 'Meus pedidos — demonstração',
            texto: 'Área demonstrativa. Esta versão não realiza checkout nem cria ou consulta pedidos.'
        },

        favoritos: {
            titulo: 'Meus favoritos',
            texto: 'Os produtos que você salvar como favoritos aparecerão aqui.'
        },

        enderecos: {
            titulo: 'Meus endereços',
            texto: 'Aqui você poderá gerenciar seu endereço principal e seu endereço alternativo.'
        },

        'guarda-roupa': {
            titulo: 'Meu guarda-roupa',
            texto: 'Seus looks e combinações de peças aparecerão aqui.'
        },

        configuracoes: {
    titulo: 'Configurações',
    texto: 'Gerencie sua conta e suas informações pessoais.'
}
    };


/* ==========================================
   ARMOIRE CENTRAL — CONFIGURAÇÕES
========================================== */

function renderizarConfiguracoes(conteudo) {

    const usuario = session?.user;

    if (!usuario || !sb) return;

    conteudo.innerHTML = `
        <div class="ac-settings">

            <p class="ac-settings-intro">
                Gerencie sua conta e personalize
                suas informações na Armoire Central.
            </p>

            <h3>INFORMAÇÕES PESSOAIS</h3>

            <button type="button" data-setting="nome">
                <i class="fa-regular fa-user"></i>
                <span>Alterar nome</span>
                <i class="fa-solid fa-chevron-right"></i>
            </button>

            <button type="button" data-setting="email">
                <i class="fa-regular fa-envelope"></i>
                <span>Alterar e-mail</span>
                <i class="fa-solid fa-chevron-right"></i>
            </button>

            <button type="button" data-setting="conta">
                <i class="fa-regular fa-id-card"></i>
                <span>Informações da conta</span>
                <i class="fa-solid fa-chevron-right"></i>
            </button>

            <h3>SEGURANÇA E PRIVACIDADE</h3>

            <button type="button" data-setting="senha">
                <i class="fa-solid fa-lock"></i>
                <span>Alterar senha</span>
                <i class="fa-solid fa-chevron-right"></i>
            </button>

            <button type="button" data-setting="privacidade">
                <i class="fa-solid fa-shield-halved"></i>
                <span>Privacidade e dados</span>
                <i class="fa-solid fa-chevron-right"></i>
            </button>

            <h3>SUPORTE</h3>

            <button type="button" data-setting="contato">
                <i class="fa-solid fa-headset"></i>
                <span>Central de atendimento</span>
                <i class="fa-solid fa-chevron-right"></i>
            </button>

            <button type="button" data-setting="sobre">
                <i class="fa-solid fa-circle-info"></i>
                <span>Sobre o sistema</span>
                <i class="fa-solid fa-chevron-right"></i>
            </button>

            <button type="button"
                    class="ac-settings-danger"
                    data-setting="excluir">
                <i class="fa-regular fa-trash-can"></i>
                <span>Solicitar exclusão da conta</span>
            </button>

            <button type="button"
                    class="ac-settings-logout"
                    data-setting="sair">
                SAIR DA CONTA
            </button>

            <div class="ac-settings-footer">
                ARMOIRE CENTRAL
                <small>Versão 1.0</small>
            </div>

        </div>
    `;

    conteudo.querySelectorAll('[data-setting]')
        .forEach(botao => {
            botao.addEventListener('click', () => {
                abrirConfiguracao(
                    botao.dataset.setting,
                    conteudo
                );
            });
        });
}


function abrirConfiguracao(tipo, conteudo) {

    const usuario = session?.user;

    if (!usuario || !sb) return;

    if (tipo === 'contato') {
        window.location.href = 'fale-conosco.html';
        return;
    }

    if (tipo === 'sair') {
        $('ac-logout').click();
        return;
    }

    const titulos = {
        nome: 'Alterar nome',
        email: 'Alterar e-mail',
        senha: 'Alterar senha',
        conta: 'Informações da conta',
        privacidade: 'Privacidade e dados',
        sobre: 'Sobre o sistema',
        excluir: 'Exclusão da conta'
    };

    $('ac-detail-title').textContent = titulos[tipo];

    conteudo.innerHTML = `
        <div class="ac-settings">
            <button type="button" id="acs-back">
                <i class="fa-solid fa-arrow-left"></i>
                <span>Voltar às configurações</span>
            </button>

            <div id="acs-content"></div>

            <p id="acs-message"
               role="status"
               aria-live="polite"></p>
        </div>
    `;

    const area = conteudo.querySelector('#acs-content');
    const mensagem = conteudo.querySelector('#acs-message');

    conteudo.querySelector('#acs-back')
        .addEventListener('click', () => {
            abrirSecaoConta('configuracoes');
        });

    function informar(texto, erro = false) {
        mensagem.textContent = texto;
        mensagem.className = erro
            ? 'acs-error'
            : 'acs-success';
    }

    const nomeAtual =
        usuario.user_metadata?.full_name ||
        usuario.user_metadata?.nome ||
        usuario.user_metadata?.name ||
        'Cliente';


    /* ALTERAR NOME */

    if (tipo === 'nome') {

        area.innerHTML = `
            <form class="acs-form">
                <label for="acs-name">Nome completo</label>

                <input id="acs-name"
                       type="text"
                       autocomplete="name"
                       minlength="2"
                       maxlength="100"
                       required>

                <button type="submit" class="acs-save">
                    SALVAR ALTERAÇÕES
                </button>
            </form>
        `;

        area.querySelector('#acs-name').value = nomeAtual;
    }


    /* ALTERAR E-MAIL */

    if (tipo === 'email') {

        area.innerHTML = `
            <form class="acs-form">
                <label>E-mail atual</label>

                <input id="acs-current-email"
                       type="email"
                       readonly>

                <label for="acs-email">Novo e-mail</label>

                <input id="acs-email"
                       type="email"
                       autocomplete="email"
                       required>

                <p>
                    A alteração poderá exigir confirmação
                    por e-mail para sua segurança.
                </p>

                <button type="submit" class="acs-save">
                    ALTERAR E-MAIL
                </button>
            </form>
        `;

        area.querySelector('#acs-current-email').value =
            usuario.email || '';
    }


    /* ALTERAR SENHA */

    if (tipo === 'senha') {

        area.innerHTML = `
            <form class="acs-form">

                <label for="acs-current-password">
                    Senha atual
                </label>

                <input id="acs-current-password"
                       type="password"
                       autocomplete="current-password"
                       required>

                <label for="acs-password">
                    Nova senha
                </label>

                <input id="acs-password"
                       type="password"
                       autocomplete="new-password"
                       minlength="8"
                       required>

                <label for="acs-confirm">
                    Confirme a nova senha
                </label>

                <input id="acs-confirm"
                       type="password"
                       autocomplete="new-password"
                       required>

                <p>
                    Utilize pelo menos oito caracteres.
                </p>

                <button type="submit" class="acs-save">
                    ATUALIZAR SENHA
                </button>

            </form>
        `;
    }


    /* INFORMAÇÕES DA CONTA */

    if (tipo === 'conta') {

        area.innerHTML = `
            <div class="acs-info">
                <label>Nome completo</label>
                <p id="acs-info-name"></p>

                <label>E-mail cadastrado</label>
                <p id="acs-info-email"></p>

                <label>Cliente desde</label>
                <p id="acs-info-date"></p>
            </div>
        `;

        area.querySelector('#acs-info-name').textContent =
            nomeAtual;

        area.querySelector('#acs-info-email').textContent =
            usuario.email || 'Não informado';

        area.querySelector('#acs-info-date').textContent =
            usuario.created_at
                ? new Date(usuario.created_at)
                    .toLocaleDateString('pt-BR')
                : 'Não informado';
    }


    /* PRIVACIDADE */

    if (tipo === 'privacidade') {

        area.innerHTML = `
            <div class="acs-info">

                <h4>Seus dados pessoais</h4>

                <p>
                    A Armoire Central utiliza informações
                    da sua conta para disponibilizar
                    os serviços da plataforma.
                </p>

                <h4>Gerenciamento de dados</h4>

                <p>
                    Você pode atualizar suas informações
                    pessoais nas configurações e solicitar
                    informações, correções ou exclusão
                    de dados através do atendimento.
                </p>

                <a class="acs-save" href="fale-conosco.html">
                    ENTRAR EM CONTATO
                </a>

            </div>
        `;
    }


    /* SOBRE O SISTEMA */

    if (tipo === 'sobre') {

        area.innerHTML = `
            <div class="acs-info">

                <h4>ARMOIRE CENTRAL</h4>

                <p>Versão 1.0</p>

                <p>
                    Plataforma de comércio eletrônico
                    de roupas autorais, desenvolvida
                    como Trabalho de Conclusão de Curso
                    em Desenvolvimento de Sistemas.
                </p>

                <p>
                    Elegância, qualidade e autenticidade.
                </p>

            </div>
        `;
    }


    /* SOLICITAÇÃO DE EXCLUSÃO */

    if (tipo === 'excluir') {

        area.innerHTML = `
            <div class="acs-info">

                <h4>Solicitar exclusão da conta</h4>

                <p>
                    A exclusão da conta poderá afetar
                    seus favoritos, endereços e looks
                    armazenados na plataforma.
                </p>

                <p>
                    Para solicitar a exclusão, entre
                    em contato com nossa central
                    de atendimento.
                </p>

                <p>
                    Nenhum dado será excluído
                    automaticamente nesta etapa.
                </p>

                <a class="acs-save acs-delete"
                   href="fale-conosco.html">
                    ACESSAR ATENDIMENTO
                </a>

            </div>
        `;
    }


    /* PROCESSAMENTO DOS FORMULÁRIOS */

    const formulario = area.querySelector('form');

    if (!formulario) return;

    formulario.addEventListener('submit', async evento => {

        evento.preventDefault();

        const botao = formulario.querySelector(
            'button[type="submit"]'
        );

        if (botao.disabled) return;

        botao.disabled = true;

        informar('Processando solicitação...');

        try {

            const { data: autenticacao, error: erroAuth } =
                await sb.auth.getUser();

            if (erroAuth) throw erroAuth;

            if (autenticacao.user?.id !== usuario.id) {
                throw new Error(
                    'Sua sessão foi alterada. Entre novamente.'
                );
            }


            /* SALVAR NOME */

            if (tipo === 'nome') {

                const nome = area
                    .querySelector('#acs-name')
                    .value.trim();

                if (nome.length < 2) {
                    throw new Error(
                        'Informe um nome válido.'
                    );
                }

                const { data: perfil, error: erroPerfil } =
                    await sb.from('profiles')
                        .update({ full_name: nome })
                        .eq('id', usuario.id)
                        .select('id')
                        .single();

                if (erroPerfil) throw erroPerfil;

                if (!perfil) {
                    throw new Error(
                        'Perfil não encontrado.'
                    );
                }

                const { error } =
                    await sb.auth.updateUser({
                        data: {
                            full_name: nome,
                            nome: nome
                        }
                    });

                if (error) {
                    throw new Error(
                        'Nome salvo no perfil, mas a ' +
                        'sincronização da conta falhou. ' +
                        'Tente salvar novamente.'
                    );
                }

                informar('Nome atualizado com sucesso!');
            }


            /* SALVAR E-MAIL */

            if (tipo === 'email') {

                const email = area
                    .querySelector('#acs-email')
                    .value.trim().toLowerCase();

                if (email === usuario.email?.toLowerCase()) {
                    throw new Error(
                        'Informe um e-mail diferente do atual.'
                    );
                }

                const { error } =
                    await sb.auth.updateUser({ email });

                if (error) throw error;

                informar(
                    'Solicitação processada. Confira sua ' +
                    'caixa de entrada para possíveis confirmações.'
                );
            }


            /* SALVAR SENHA */

            if (tipo === 'senha') {

                const atual = area
                    .querySelector('#acs-current-password')
                    .value;

                const senha = area
                    .querySelector('#acs-password')
                    .value;

                const confirmacao = area
                    .querySelector('#acs-confirm')
                    .value;

                if (senha.length < 8) {
                    throw new Error(
                        'A senha deve ter pelo menos 8 caracteres.'
                    );
                }

                if (senha !== confirmacao) {
                    throw new Error(
                        'As novas senhas não coincidem.'
                    );
                }

                if (senha === atual) {
                    throw new Error(
                        'Escolha uma senha diferente da atual.'
                    );
                }

                const { error: erroValidacao } =
                    await sb.auth.signInWithPassword({
                        email: autenticacao.user.email,
                        password: atual
                    });

                if (erroValidacao) {
                    throw new Error(
                        'Não foi possível validar a senha atual.'
                    );
                }

                const { error } =
                    await sb.auth.updateUser({
                        password: senha
                    });

                if (error) throw error;

                formulario.reset();

                informar('Senha atualizada com sucesso!');
            }

        } catch (erro) {

            console.error('Armoire Configurações:', erro);

            informar(
                erro.message ||
                'Não foi possível concluir a operação.',
                true
            );

        } finally {

            botao.disabled = false;

        }

    });

}

    
function abrirSecaoConta(secao) {
    const dados = secoesConta[secao];

    if (!dados) return;

    if (!session?.user) {
        abrirConta();
        return;
    }

    $('ac-account-home').hidden = true;
    $('ac-account-detail').hidden = false;

    $('ac-detail-title').textContent = dados.titulo;

    const conteudo = $('ac-detail-content');
    conteudo.replaceChildren();

    if (secao === 'configuracoes') {
        renderizarConfiguracoes(conteudo);
        return;
    }

    const descricao = document.createElement('p');

    descricao.className = 'ac-detail-description';
    descricao.textContent = dados.texto;

    conteudo.appendChild(descricao);
}


    function voltarMinhaConta() {
        $('ac-account-detail').hidden = true;
        $('ac-account-home').hidden = false;
    }

    document
        .querySelectorAll('[data-ac-section]')
        .forEach((botao) => {
            botao.addEventListener('click', () => {
                abrirSecaoConta(
                    botao.dataset.acSection
                );
            });
        });

    $('ac-account-back').addEventListener(
        'click',
        voltarMinhaConta
    );


    // ==========================================
    // 15. ÍCONES DE PERFIL DO SITE
    // ==========================================

    function exibirConta() {
        if (session?.user) {
            voltarMinhaConta();
            open('drawer');
        } else {
            setMode('login');
            open('modal');
            $('ac-submit').disabled = !sb;
            if (erroSessao) message(erroSessao, true);
        }
    }
    function abrirConta() {
        if (sessaoCarregada) { exibirConta(); return Promise.resolve(); }
        toast('Verificando sua sessão...');
        return window.armoireAuthReady.then(exibirConta);
    }
    window.armoireConta = { abrir: abrirConta };

    document
        .querySelectorAll('.fa-user, .icone-perfil')
        .forEach((icone) => {
            const alvo =
                icone.closest('a, button, .icone-perfil') ||
                icone;

            if (alvo.dataset.acBound) {
                return;
            }

            alvo.dataset.acBound = '1';

            alvo.setAttribute('role', 'button');
            alvo.setAttribute('tabindex', '0');

            alvo.setAttribute(
                'aria-label',
                'Abrir minha conta'
            );

            function ativar(evento) {
                evento.preventDefault();
                abrirConta();
            }

            alvo.addEventListener('click', ativar);

            if (!alvo.matches('button')) alvo.addEventListener('keydown', (evento) => {
                if (
                    evento.key === 'Enter' ||
                    evento.key === ' '
                ) {
                    evento.preventDefault();
                    ativar(evento);
                }
            });
        });


    // ==========================================
    // 16. FECHAR PAINÉIS
    // ==========================================

    document
        .querySelectorAll('[data-ac-close]')
        .forEach((botao) => {
            botao.addEventListener('click', close);
        });

    overlay.addEventListener('click', close);

    document.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape') {
            close();
        }
    });


    // ==========================================
    // 17. ALTERNAR LOGIN E CADASTRO
    // ==========================================

    $('ac-switch').addEventListener('click', () => {
        setMode(
            mode === 'login' ? 'signup' : 'login'
        );
    });


    // ==========================================
    // 18. SAIR DA CONTA
    // ==========================================

    $('ac-logout').addEventListener(
        'click',
        async () => {
            if (busy) {
                return;
            }

            busy = true;
            $('ac-logout').disabled = true;

            try {
                const { error } = await executar(sb.auth.signOut(), true);

                if (error) {
                    throw error;
                }

                session = null;

                updateAccount();
                voltarMinhaConta();
                close();

                toast('Você saiu da sua conta.');

            } catch (erro) {
                console.error(
                    'Armoire: erro ao sair da conta:',
                    erro
                );

                toast(
                    'Não foi possível sair da conta. Tente novamente.'
                );

            } finally {
                busy = false;
                $('ac-logout').disabled = false;
            }
        }
    );


    // ==========================================
    // 19. MONITORAR ALTERAÇÕES DE SESSÃO
    // ==========================================

    sb?.auth.onAuthStateChange(
        (_evento, novaSessao) => {
            const anterior = session?.user?.id;
            versaoSessao++;
            sessaoCarregada = true;
            erroSessao = '';
            session = novaSessao;
            if (anterior !== session?.user?.id) {
                voltarMinhaConta();
                $('ac-detail-content').replaceChildren();
                if (!session?.user) close();
            }

            updateAccount();
        }
    );


    // ==========================================
    // 20. INICIALIZAÇÃO
    // ==========================================

    window.armoireAuthReady = syncSession();


// ==========================================
// ABRIR LOGIN AO CLICAR EM FAVORITOS
// ==========================================

document.addEventListener(
    'armoire:solicitar-login',
    () => {
        session = null;
        updateAccount();
        exibirConta();
    }
    
);
})();

