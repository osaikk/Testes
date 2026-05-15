const LS_KEY = "produtos";

const defaultProdutos = [
  {
    id: 1,
    nome: "Umidificador de Ar Ultrassônico",
    preco: "188,80",
    categoria: "Eletrodomésticos",
    imagem: "https://down-br.img.susercontent.com/file/sg-11134201-7rdwa-lxsn8516a8ay2c@resize_w450_nl.webp",
    link: "https://shopee.com.br/product/309850645/21599326227?exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QABpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAMRoz0ZUjQw0QlRa--FjB0AKnHQPF7xv4DyGj9-GQwqn4zSdB6gztmw7ebmtsZs9FPJxlVqctc57WUE3IRqmNpcGhlcnRleHTElwAAAAw0RfdowsCurOOX8Bsbvz8pO6zUeWyrCzYhs4JVnXKagskhsrKuGwtAJ5bFOCnYgAaLtwURW9xRgxq4jZ7YDwzRrYvuN4bjm5o0N36KXT_4yFA0F-h59AnL-BW4-1iuB1CpPMdjfGzaExm9hLzl3_u_8vZ1KUEQNEp7cdTqq6IOJSXV8zlVLy9S4e7t42J3bxRjoO0&mmp_pid=an_18319450566&share_channel_code=1&uls_trackid=55lbt65g00qr&utm_campaign=id_jWgZy5azmN&utm_content=----&utm_medium=affiliates&utm_source=an_18319450566&utm_term=ewh3op3kd8es"
  },
  {
    id: 2,
    nome: "UNITERMI Chaleira Elétrica",
    preco: "49,99",
    categoria: "Eletrodomésticos",
    imagem: "https://down-br.img.susercontent.com/file/br-11134207-820ly-mn8vyu71escg8d@resize_w450_nl.webp",
    link: "https://shopee.com.br/product/462556384/23397376349?exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QABpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAMRoz0ZUjQw0QlRa--FjB0AKnHQPF7xv4DyGj9-GQwqn4zSdB6gztmw7ebmtsZs9FPJxlVqctc57WUE3IRqmNpcGhlcnRleHTElwAAAAx5IdpzKTTeNIuWjpCdtAIRHMJlqdqUDExLAfi-3GuJ7LOMJDDu3mgFqeEAXWALvY2v0qLVJS3nVHpc8y8C0iBejPX93hB9yDMtrqsJbBKgLVT5CMybNcg6G960KBhAy-tdyRGce1CZoU6CJgyOFXYQoxzQ06xvipvMXQoyaogVVjnvI4gvPZ4z8-U-CfaUDbWUJPQ&mmp_pid=an_18319450566&share_channel_code=1&uls_trackid=55lbte5o00gr&utm_campaign=id_j63q19UIuB&utm_content=----&utm_medium=affiliates&utm_source=an_18319450566&utm_term=ewh3v8pd3uks"
  },
  {
    id: 3,
    nome: "Titânium Jóis de Aço Zircônico Colar Borboleta",
    preco: "20,46",
    categoria: "Acessórios",
    imagem: "https://down-br.img.susercontent.com/file/cn-11134207-820l4-mjthx2kmxq111d_tn",
    link: "https://shopee.com.br/product/709291953/22096062145?exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QABpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAMRoz0ZUjQw0QlRa--FjB0AKnHQPF7xv4DyGj9-GQwqn4zSdB6gztmw7ebmtsZs9FPJxlVqctc57WUE3IRqmNpcGhlcnRleHTElwAAAAxfX1AFBxc17f_0voNXSMXkmkNCTxD_E2cU5qOUv0CEFrXxsKG5lF6EHTbAiHMesCxayWyE5RtCfzhUyQn0Eb4fJNsp-Gim3a_HA3jZCl9i94eXO_6WfsRzVgxyiglf4J8M1s4FOzSl61oxhmQMVseMS7aYPByCxgeftk1mRu3pZxvsspLCRLzOxQzEYvYkTUNBYBo&mmp_pid=an_18319450566&share_channel_code=1&uls_trackid=55lbtie3016u&utm_campaign=id_DSKPQqnJaB&utm_content=----&utm_medium=affiliates&utm_source=an_18319450566&utm_term=ewh3yq3yrcej"
  }
];

function carregarProdutos() {
  const dados = localStorage.getItem(LS_KEY);
  if (!dados) return defaultProdutos.slice();

  try {
    const armazenados = JSON.parse(dados);
    if (!Array.isArray(armazenados)) return defaultProdutos.slice();

    return armazenados.map((produto, index) => ({
      id: produto.id || index + 1,
      nome: produto.nome || "",
      preco: produto.preco || "",
      categoria: produto.categoria || "Sem categoria",
      imagem: produto.imagem || "",
      link: produto.link || "#"
    }));
  } catch (error) {
    return defaultProdutos.slice();
  }
}

let listaProdutos = carregarProdutos();

const produtos = document.getElementById("produtos");
const campoPesquisa = document.getElementById("campoPesquisa");
const categoriasContainer = document.getElementById("categorias");
const adminLoginSection = document.getElementById("adminLoginSection");
const adminSenha = document.getElementById("adminSenha");
const adminPanel = document.getElementById("adminPanel");
const adminMensagem = document.getElementById("adminMensagem");
const nomeProduto = document.getElementById("nomeProduto");
const precoProduto = document.getElementById("precoProduto");
const imagemProduto = document.getElementById("imagemProduto");
const linkProduto = document.getElementById("linkProduto");
const categoriaProduto = document.getElementById("categoriaProduto");
const btnAdicionar = document.getElementById("btnAdicionar");
const btnEntrar = document.getElementById("btnEntrar");
const adminConfigIcon = document.getElementById("adminConfigIcon");
const configPanel = document.getElementById("configPanel");
const novaSenhaAdmin = document.getElementById("novaSenhaAdmin");
const confirmarSenhaAdmin = document.getElementById("confirmarSenhaAdmin");
const btnSalvarConfig = document.getElementById("btnSalvarConfig");
const btnFecharConfig = document.getElementById("btnFecharConfig");
const configMensagem = document.getElementById("configMensagem");
const painelGerenciar = document.querySelector('.painel');

const ADMIN_PASS_KEY = "adminPassword";
const defaultAdminPassword = "1234";

let categoriaAtiva = null;
let adminAutenticado = false;

function saveProdutos() {
  localStorage.setItem(LS_KEY, JSON.stringify(listaProdutos));
}

function getTextoPesquisa() {
  return campoPesquisa ? campoPesquisa.value.toLowerCase() : "";
}

function getProdutosAtuais() {
  const texto = getTextoPesquisa();

  return listaProdutos.filter((produto) => {
    const busca = !texto || produto.nome.toLowerCase().includes(texto);
    const categoriaValida = !categoriaAtiva || produto.categoria === categoriaAtiva;
    return busca && categoriaValida;
  });
}

function renderizarCategorias() {
  if (!categoriasContainer) return;

  const categoriasUnicas = [...new Set(listaProdutos.map((produto) => produto.categoria || "Sem categoria"))];
  categoriasContainer.innerHTML = "";

  categoriasUnicas.forEach((categoria) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = categoria;
    botao.classList.toggle("ativo", categoria === categoriaAtiva);
    botao.addEventListener("click", () => toggleCategoria(categoria));
    categoriasContainer.appendChild(botao);
  });
}

function renderizarProdutos(lista, options = { showDelete: false }) {
  if (!produtos) return;

  produtos.innerHTML = "";

  if (lista.length === 0) {
    produtos.innerHTML = "<p class='sem-produtos'>Nenhum produto encontrado.</p>";
    return;
  }

  lista.forEach((produto) => {
    produtos.innerHTML += `
      <div class="produto">
        <img src="${produto.imagem}" alt="${produto.nome}">
        <h2>${produto.nome}</h2>
        <p class="preco">R$ ${produto.preco}</p>
        <p class="categoria-info">${produto.categoria}</p>
        <div class="produto-acoes">
          <a class="botao-oferta" href="${produto.link}" target="_blank" rel="noreferrer">Ver Oferta</a>
          ${options.showDelete ? `<button type="button" class="botao-excluir" data-id="${produto.id}">Excluir</button>` : ""}
        </div>
      </div>
    `;
  });

  if (options.showDelete) {
    const botoesExcluir = produtos.querySelectorAll(".botao-excluir");
    botoesExcluir.forEach((botao) => {
      const produtoId = Number(botao.dataset.id);
      botao.addEventListener("click", () => removerProduto(produtoId));
    });
  }
}

function toggleCategoria(categoria) {
  categoriaAtiva = categoriaAtiva === categoria ? null : categoria;
  renderizarCategorias();
  renderizarProdutos(getProdutosAtuais(), { showDelete: adminAutenticado });
}

function mostrarPainelAdmin() {
  if (adminLoginSection) adminLoginSection.style.display = "none";
  if (adminPanel) adminPanel.style.display = "block";
  if (adminConfigIcon) adminConfigIcon.style.display = "flex";
  if (painelGerenciar) painelGerenciar.style.display = "block";
}

function esconderPainelAdmin() {
  if (adminLoginSection) adminLoginSection.style.display = "none";
  if (adminPanel) adminPanel.style.display = "none";
  if (adminConfigIcon) adminConfigIcon.style.display = "flex";
  if (painelGerenciar) painelGerenciar.style.display = "none";
  fecharConfigPanel();
}

function obterSenhaAdmin() {
  return localStorage.getItem(ADMIN_PASS_KEY) || defaultAdminPassword;
}

function abrirConfigPanel() {
  if (configPanel) configPanel.classList.add("ativo");
}

function fecharConfigPanel() {
  if (configPanel) configPanel.classList.remove("ativo");
  if (configMensagem) configMensagem.textContent = "";
  if (novaSenhaAdmin) novaSenhaAdmin.value = "";
  if (confirmarSenhaAdmin) confirmarSenhaAdmin.value = "";
}

function salvarConfiguracoes() {
  if (!adminAutenticado) return;
  if (!novaSenhaAdmin || !confirmarSenhaAdmin || !configMensagem) return;

  const novaSenha = novaSenhaAdmin.value.trim();
  const confirmarSenha = confirmarSenhaAdmin.value.trim();

  if (!novaSenha || !confirmarSenha) {
    configMensagem.textContent = "Preencha os campos de senha.";
    return;
  }

  if (novaSenha !== confirmarSenha) {
    configMensagem.textContent = "As senhas não conferem.";
    return;
  }

  localStorage.setItem(ADMIN_PASS_KEY, novaSenha);
  configMensagem.textContent = "Senha alterada com sucesso.";
  novaSenhaAdmin.value = "";
  confirmarSenhaAdmin.value = "";
}

function entrarAdmin() {
  if (!adminSenha) return;

  if (adminSenha.value === obterSenhaAdmin()) {
    adminAutenticado = true;
    if (adminMensagem) adminMensagem.textContent = "";
    mostrarPainelAdmin();
    renderizarCategorias();
    renderizarProdutos(getProdutosAtuais(), { showDelete: true });
  } else {
    if (adminMensagem) adminMensagem.textContent = "Senha incorreta. Tente novamente.";
  }
}

function adicionarProduto() {
  if (!adminAutenticado) return;
  if (!nomeProduto || !precoProduto || !imagemProduto || !linkProduto || !categoriaProduto) return;

  const nome = nomeProduto.value.trim();
  const preco = precoProduto.value.trim();
  const imagem = imagemProduto.value.trim();
  const link = linkProduto.value.trim();
  const categoria = categoriaProduto.value.trim();

  if (!nome || !preco || !imagem || !link || !categoria) {
    alert("Preencha todos os campos para adicionar o produto.");
    return;
  }

  const novoProduto = {
    id: Date.now(),
    nome,
    preco,
    categoria,
    imagem,
    link
  };

  listaProdutos.push(novoProduto);
  saveProdutos();
  renderizarCategorias();
  renderizarProdutos(getProdutosAtuais(), { showDelete: true });

  nomeProduto.value = "";
  precoProduto.value = "";
  imagemProduto.value = "";
  linkProduto.value = "";
  categoriaProduto.value = "";
}

function removerProduto(id) {
  if (!adminAutenticado) return;
  listaProdutos = listaProdutos.filter((produto) => produto.id !== id);
  saveProdutos();
  renderizarCategorias();
  renderizarProdutos(getProdutosAtuais(), { showDelete: true });
}

if (campoPesquisa) {
  campoPesquisa.addEventListener("input", () => {
    renderizarProdutos(getProdutosAtuais(), { showDelete: adminAutenticado });
  });
}

if (btnAdicionar) {
  btnAdicionar.addEventListener("click", adicionarProduto);
}

if (btnEntrar) {
  btnEntrar.addEventListener("click", entrarAdmin);
}

if (adminConfigIcon) {
  adminConfigIcon.addEventListener("click", () => {
    if (!adminAutenticado) {
      if (adminLoginSection) {
        adminLoginSection.style.display = "block";
        if (adminSenha) adminSenha.focus();
      }
    } else {
      abrirConfigPanel();
    }
  });

  // Mostrar a engrenagem também na página inicial (visível antes do login)
  adminConfigIcon.style.display = "flex";
}

if (btnSalvarConfig) {
  btnSalvarConfig.addEventListener("click", salvarConfiguracoes);
}

if (btnFecharConfig) {
  btnFecharConfig.addEventListener("click", fecharConfigPanel);
}

const isAdminPage = typeof window !== 'undefined' && (window.location.href.includes('/adm/') || window.location.href.includes('/admin/') || window.location.href.endsWith('adm/admin.html') || window.location.href.endsWith('admin/admin.html'));

if (adminPanel) {
  if (isAdminPage) {
    // Se estivermos na página administrativa separada, mostrar o painel e o formulário de login
    if (adminPanel) adminPanel.style.display = "block";
    if (adminLoginSection) adminLoginSection.style.display = "block";
    if (adminConfigIcon) adminConfigIcon.style.display = "none";
    if (painelGerenciar) painelGerenciar.style.display = "none";
  } else {
    esconderPainelAdmin();
  }
}

renderizarCategorias();
renderizarProdutos(getProdutosAtuais(), { showDelete: adminAutenticado });
