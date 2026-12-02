import { useState } from "react";
import "./App.css";

type StatusConversa = "nova" | "atendimento";

type Conversa = {
  id: number;
  nome: string;
  assunto: string;
  mensagem: string;
  horario: string;
  status: StatusConversa;
};

type Mensagem = {
  id: number;
  conversaId: number;
  remetente: "usuario" | "atendente";
  texto: string;
  horario: string;
};

type Administrador = {
  usuario: string;
  senha: string;
  nome: string;
};

const administradores: Administrador[] = [
  {
    usuario: "ezer",
    senha: "123456",
    nome: "Ezer",
  },
  {
    usuario: "wendel",
    senha: "123456",
    nome: "Wendel",
  },
  {
    usuario: "hellen",
    senha: "123456",
    nome: "Héllen",
  },
];

const conversasIniciais: Conversa[] = [
  {
    id: 1,
    nome: "João da Silva",
    assunto: "Dúvidas sobre documentos",
    mensagem: "Olá, tenho uma dúvida sobre minha Carta Frete.",
    horario: "10:32",
    status: "nova",
  },
  {
    id: 2,
    nome: "Carlos Souza",
    assunto: "Problemas com o sistema",
    mensagem: "Meu aplicativo apresentou um erro.",
    horario: "10:25",
    status: "nova",
  },
  {
    id: 3,
    nome: "Maria Oliveira",
    assunto: "Cadastrar meu comércio no app",
    mensagem: "Gostaria de saber como cadastrar meu comércio.",
    horario: "09:48",
    status: "atendimento",
  },
];

const mensagensIniciais: Mensagem[] = [
  {
    id: 1,
    conversaId: 1,
    remetente: "usuario",
    texto: "Olá, tenho uma dúvida sobre minha Carta Frete.",
    horario: "10:32",
  },
  {
    id: 3,
    conversaId: 2,
    remetente: "usuario",
    texto: "Meu aplicativo apresentou um erro.",
    horario: "10:25",
  },
  {
    id: 4,
    conversaId: 3,
    remetente: "usuario",
    texto: "Gostaria de saber como cadastrar meu comércio.",
    horario: "09:48",
  },
];

function App() {
  const [usuarioLogado, setUsuarioLogado] =
    useState<Administrador | null>(null);

  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [erroLogin, setErroLogin] = useState("");

  const [conversas, setConversas] =
    useState<Conversa[]>(conversasIniciais);

  const [conversaSelecionada, setConversaSelecionada] =
    useState<Conversa>(conversasIniciais[0]);

  const [mensagens, setMensagens] =
    useState<Mensagem[]>(mensagensIniciais);

  const [mensagem, setMensagem] = useState("");
  const [busca, setBusca] = useState("");

  function fazerLogin() {
    const usuarioDigitado = usuario.trim().toLowerCase();
    const senhaDigitada = senha.trim();

    const administrador = administradores.find(
      (item) =>
        item.usuario === usuarioDigitado &&
        item.senha === senhaDigitada
    );

    if (!administrador) {
      setErroLogin("Usuário ou senha incorretos.");
      return;
    }

    setUsuarioLogado(administrador);
    setErroLogin("");
    setUsuario("");
    setSenha("");
  }

  function sair() {
    setUsuarioLogado(null);
  }

  const conversasFiltradas = conversas.filter((conversa) => {
    const termo = busca.toLowerCase();

    return (
      conversa.nome.toLowerCase().includes(termo) ||
      conversa.assunto.toLowerCase().includes(termo) ||
      conversa.mensagem.toLowerCase().includes(termo)
    );
  });

  const mensagensDaConversa = mensagens.filter(
    (item) => item.conversaId === conversaSelecionada.id
  );

  function selecionarConversa(conversa: Conversa) {
    const conversaAtualizada: Conversa = {
      ...conversa,
      status: "atendimento",
    };

    setConversaSelecionada(conversaAtualizada);

    setConversas((lista) =>
      lista.map((item) =>
        item.id === conversa.id
          ? conversaAtualizada
          : item
      )
    );
  }

  function enviarMensagem() {
    const texto = mensagem.trim();

    if (!texto) {
      return;
    }

    const agora = new Date();

    const horario = agora.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const novaMensagem: Mensagem = {
      id: Date.now(),
      conversaId: conversaSelecionada.id,
      remetente: "atendente",
      texto,
      horario,
    };

    setMensagens((lista) => [...lista, novaMensagem]);

    const conversaAtualizada: Conversa = {
      ...conversaSelecionada,
      mensagem: texto,
      horario,
      status: "atendimento",
    };

    setConversas((lista) =>
      lista.map((item) =>
        item.id === conversaSelecionada.id
          ? conversaAtualizada
          : item
      )
    );

    setConversaSelecionada(conversaAtualizada);
    setMensagem("");
  }

  if (!usuarioLogado) {
    return (
      <div className="telaLogin">
        <div className="cardLogin">
          <div className="logoLogin">
            <img
              src="/logo.png"
              alt="Logo Conectando Destino"
            />
          </div>

          <h1>Conectando Destino</h1>

          <p className="subtituloLogin">
            Central de Suporte
          </p>

          <div className="formLogin">
            <label>Usuário</label>

            <input
              type="text"
              value={usuario}
              onChange={(event) =>
                setUsuario(event.target.value)
              }
              placeholder="Digite seu usuário"
              autoComplete="username"
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  fazerLogin();
                }
              }}
            />

            <label>Senha</label>

            <input
              type="password"
              value={senha}
              onChange={(event) =>
                setSenha(event.target.value)
              }
              placeholder="Digite sua senha"
              autoComplete="current-password"
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  fazerLogin();
                }
              }}
            />

            {erroLogin && (
              <div className="erroLogin">
                {erroLogin}
              </div>
            )}

            <button
              type="button"
              className="botaoEntrar"
              onClick={fazerLogin}
            >
              Entrar
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="topo">
        <div className="logoArea">
          <div className="logoIcone">
            <img
              src="/logo.png"
              alt="Logo Conectando Destino"
            />
          </div>

          <div>
            <h1>Conectando Destino</h1>
            <p>Central de Suporte</p>
          </div>
        </div>

        <div className="atendente">
          <div className="avatarAtendente">
            {usuarioLogado.nome.charAt(0)}
          </div>

          <div>
            <strong>{usuarioLogado.nome}</strong>
            <span>Online</span>
          </div>

          <button
            type="button"
            className="botaoSair"
            onClick={sair}
          >
            Sair
          </button>
        </div>
      </header>

      <main className="conteudo">
        <aside className="listaConversas">
          <div className="cabecalhoConversas">
            <div>
              <h2>Conversas</h2>
              <p>Atendimentos dos usuários</p>
            </div>

            <span className="contadorConversas">
              {conversas.length}
            </span>
          </div>

          <div className="campoBusca">
            <span>⌕</span>

            <input
              type="text"
              value={busca}
              onChange={(event) =>
                setBusca(event.target.value)
              }
              placeholder="Pesquisar conversa..."
            />
          </div>

          <div className="conversas">
            {conversasFiltradas.length === 0 ? (
              <div className="semConversas">
                Nenhuma conversa encontrada.
              </div>
            ) : (
              conversasFiltradas.map((conversa) => (
                <button
                  key={conversa.id}
                  type="button"
                  className={`conversa ${
                    conversaSelecionada.id === conversa.id
                      ? "conversaAtiva"
                      : ""
                  }`}
                  onClick={() =>
                    selecionarConversa(conversa)
                  }
                >
                  <div className="avatarUsuario">
                    {conversa.nome.charAt(0)}
                  </div>

                  <div className="informacoesConversa">
                    <div className="linhaNome">
                      <strong>{conversa.nome}</strong>
                      <span>{conversa.horario}</span>
                    </div>

                    <span className="assunto">
                      {conversa.assunto}
                    </span>

                    <p>{conversa.mensagem}</p>
                  </div>

                  {conversa.status === "nova" && (
                    <span className="pontoNova" />
                  )}
                </button>
              ))
            )}
          </div>
        </aside>

        <section className="areaAtendimento">
          <div className="cabecalhoAtendimento">
            <div className="usuarioAtendimento">
              <div className="avatarGrande">
                {conversaSelecionada.nome.charAt(0)}
              </div>

              <div>
                <h2>{conversaSelecionada.nome}</h2>
                <p>{conversaSelecionada.assunto}</p>
              </div>
            </div>

            <div className="statusAtendimento">
              <span />
              Atendimento em andamento
            </div>
          </div>

          <div className="mensagens">
            <div className="dataMensagem">Hoje</div>

            {mensagensDaConversa.length === 0 ? (
              <div className="semMensagens">
                Nenhuma mensagem nesta conversa.
              </div>
            ) : (
              mensagensDaConversa.map((item) => (
                <div
                  key={item.id}
                  className={`mensagem ${
                    item.remetente === "usuario"
                      ? "recebida"
                      : "enviada"
                  }`}
                >
                  {item.remetente === "usuario" && (
                    <div className="mensagemNome">
                      {conversaSelecionada.nome}
                    </div>
                  )}

                  {item.remetente === "atendente" && (
                    <div className="mensagemNome mensagemNomeAtendente">
                      {usuarioLogado.nome}
                    </div>
                  )}

                  <p>{item.texto}</p>

                  <span>{item.horario}</span>
                </div>
              ))
            )}
          </div>

          <div className="areaResposta">
            <input
              type="text"
              value={mensagem}
              onChange={(event) =>
                setMensagem(event.target.value)
              }
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  enviarMensagem();
                }
              }}
              placeholder="Digite sua resposta..."
            />

            <button
              type="button"
              onClick={enviarMensagem}
              aria-label="Enviar mensagem"
            >
              ➤
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;