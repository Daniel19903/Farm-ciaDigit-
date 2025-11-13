// ==============================
// FUNÇÃO DO LEITOR DE CÓDIGO DE BARRAS
// ==============================

// Simula a ativação do leitor de código de barras
function ativarLeitor() {
  alert("Leitor ativado! Escaneie o código com a câmera do seu celular.");
}

// ==============================
// BANCO DE DADOS SIMULADO DE PRODUTOS
// ==============================

// Lista de produtos disponíveis para comparação
const produtos = {
  dipirona: {
    nome: "Dipirona 500mg", // Nome do produto
    marca: "Genérico", // Marca
    preco: "R$ 5,99", // Preço
    beneficios: "Analgésico e antitérmico", // Benefícios
    disponibilidade: "Em estoque" // Disponibilidade
  },
  paracetamol: {
    nome: "Paracetamol 750mg",
    marca: "Tylenol",
    preco: "R$ 12,90",
    beneficios: "Reduz febre e dor",
    disponibilidade: "Em estoque"
  },
  ibuprofeno: {
    nome: "Ibuprofeno 400mg",
    marca: "Advil",
    preco: "R$ 9,50",
    beneficios: "Anti-inflamatório e analgésico",
    disponibilidade: "Poucas unidades"
  }
};

// ==============================
// ARRAY PARA ARMAZENAR PRODUTOS SELECIONADOS
// ==============================

let selecionados = []; // Armazena os produtos escolhidos para comparação

// ==============================
// EVENTO DE AUTOCOMPLETE NO CAMPO DE BUSCA
// ==============================

// Quando o usuário digita no campo de busca...
document.getElementById("busca-produto").addEventListener("input", function () {
  const termo = this.value.toLowerCase(); // Converte o texto para minúsculo
  const sugestoes = Object.keys(produtos).filter(p =>
    produtos[p].nome.toLowerCase().includes(termo)
  ); // Filtra os produtos que contêm o termo digitado

  const container = document.getElementById("sugestoes"); // Área onde aparecem as sugestões
  container.innerHTML = ""; // Limpa sugestões anteriores

  // Para cada sugestão encontrada, cria um item clicável
  sugestoes.forEach(p => {
    const div = document.createElement("div");
    div.textContent = produtos[p].nome; // Exibe o nome do produto
    div.onclick = () => selecionarProduto(p); // Ao clicar, chama a função de seleção
    container.appendChild(div); // Adiciona à lista de sugestões
  });
});

// ==============================
// FUNÇÃO PARA SELECIONAR PRODUTO E EXIBIR COMPARAÇÃO
// ==============================

function selecionarProduto(chave) {
  // Verifica se já foram selecionados dois produtos
  if (selecionados.length >= 2) {
    alert("Você já selecionou dois produtos.");
    return;
  }

  const produto = produtos[chave]; // Recupera os dados do produto selecionado

  // Define qual card será preenchido: produtoA ou produtoB
  const card = document.getElementById(selecionados.length === 0 ? "produtoA" : "produtoB");

  // Insere as informações do produto no card
  card.innerHTML = `
    <h3>${produto.nome}</h3>
    <p><strong>Marca:</strong> ${produto.marca}</p>
    <p><strong>Preço:</strong> ${produto.preco}</p>
    <p><strong>Benefícios:</strong> ${produto.beneficios}</p>
    <p><strong>Disponibilidade:</strong> ${produto.disponibilidade}</p>
  `;

  card.classList.add("show"); // Aplica a animação de entrada
  selecionados.push(chave); // Adiciona o produto à lista de selecionados

  // Limpa o campo de busca e as sugestões
  document.getElementById("busca-produto").value = "";
  document.getElementById("sugestoes").innerHTML = "";
}