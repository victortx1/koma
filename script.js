// ============================================================
// KOMA SMASH HOUSE - SCRIPT COMPLETO
// Sistema de cardápio, montagem de Açaí, Barcas e Carrinho
// ============================================================

// ============================================================
// CONFIGURAÇÕES
// ============================================================

const LINK_DELIVERY =
  "https://ohmenu.com.br/teixeiracentro?fbclid=PAcGRvZgRleHRuA2FlbQIxMQBzcnJjBmFwcF9pZAwyNTYyODEwNDA1NTgAAacUTgA-xmKvULqo6bATN5HztJXCn6M6-XlgntRFx-Hdd_Pi1Giy1KNd9utYqQ_aem_DtrrPFSPAwO-pUX51rk1TA";

const LINK_MAPS =
  "https://maps.app.goo.gl/vyv2qWeXwjjx6RLAA";

const WHATSAPP = "73999599709";

const STORAGE_KEY =
  "koma_smash_house_carrinho";

// ============================================================
// CATEGORIAS
// ============================================================

const categorias = [
  {
    id: "todos",
    nome: "Todos"
  },
  {
    id: "acai",
    nome: "Açaí"
  },
  {
    id: "bebidas",
    nome: "Bebidas"
  }
];

// ============================================================
// PRODUTOS
// ============================================================

const produtos = [

  {
    id: 2,
    nome: "Açaí 400ml",
    descricao: "Açaí cremoso na medida certa.",
    preco: 9.99,
    imagem: "imagens/produtos/AÇAI.jfif",
    categoria: "acai"
  },

  {
    id: 1,
    nome: "Açaí 300ml",
    descricao: "Açaí cremoso para matar a vontade.",
    preco: 12.90,
    imagem: "imagens/produtos/500.jfif",
    categoria: "acai"
  },

  {
    id: 4,
    nome: "Açai comandante",
    descricao:
      "Montagem para escolher os complementos feito com a linha açaí plus, sendo mais natural com 60% de polpa e sem xarope guaraná.",
    preco: 12.00,
    imagem: "imagens/produtos/comandante.png",
    categoria: "acai"
  },

  {
    id: 5,
    nome: "Açaí Premium Zero Açúcar",
    descricao:
      "Montagem para escolher os complementos feito com a linha zero açúcar.",
    preco: 12.00,
    imagem: "imagens/produtos/comandante.png",
    categoria: "acai"
  },

  {
    id: 6,
    nome: "BARCAS",
    descricao: "Escolha o tamanho da sua barca.",
    preco: 0.00,
    imagem: "imagens/produtos/barcas.jfif",
    categoria: "acai"
  },

  {
    id: 7,
    nome: "Açaí Tradicional Comandante",
    descricao:
      "Montagem tradicional feito com a linha açaí plus, sendo mais natural com 60% de polpa e sem xarope guaraná, podendo escolher entre um creme, leite em pó, granola, banana e uma cobertura.",
    preco: 10.00,
    imagem: "imagens/produtos/acais.jfif",
    categoria: "acai"
  },

  {
    id: 8,
    nome: "Açaí Tradicional Zero Açúcar",
    descricao:
      "Montagem tradicional feito com a linha açaí zero açúcar, podendo escolher entre um creme, leite em pó, granola, banana e uma cobertura.",
    preco: 13.99,
    imagem: "imagens/produtos/acais.jfif",
    categoria: "acai"
  },

  {
    id: 9,
    nome: "AGUA MINERAL",
    descricao: "AGUA.",
    preco: 3.00,
    imagem: "imagens/produtos/agua.jfif",
    categoria: "bebidas"
  }

];

// ============================================================
// COMPLEMENTOS ANTIGOS
// ============================================================

const complementos = [

  {
    id: 1,
    nome: "Banana",
    preco: 0
  },

  {
    id: 2,
    nome: "Morango",
    preco: 0
  },

  {
    id: 3,
    nome: "Granola",
    preco: 0
  },

  {
    id: 4,
    nome: "Leite em pó",
    preco: 0
  },

  {
    id: 5,
    nome: "Paçoca",
    preco: 0
  },

  {
    id: 6,
    nome: "Nutella",
    preco: 3.00
  },

  {
    id: 7,
    nome: "Morango extra",
    preco: 3.00
  },

  {
    id: 8,
    nome: "Leite Ninho",
    preco: 2.00
  }

];

// ============================================================
// MONTAGEM DO AÇAÍ
// ============================================================

const montagemAcai = {

  proporcao: [

    {
      id: "mais-acai",
      nome: "Mais açaí do que creme",
      preco: 0
    },

    {
      id: "metade-creme",
      nome: "Metade creme",
      preco: 0
    },

    {
      id: "mais-creme",
      nome: "Mais creme do que açaí",
      preco: 0
    }

  ],

  cremes: [

    {
      id: "cupuaçu",
      nome: "Creme de Cupuaçu",
      preco: 0
    },

    {
      id: "maracuja",
      nome: "Creme de Maracujá",
      preco: 0
    },

    {
      id: "ninho-trufado",
      nome: "Creme de Ninho Trufado",
      preco: 0
    },

    {
      id: "chocolate-belga",
      nome: "Creme de Chocolate Belga",
      preco: 0
    },

    {
      id: "ovomaltine",
      nome: "Creme de Ovomaltine",
      preco: 0
    }

  ],

  ingredientes: [

    {
      id: "leite-po",
      nome: "Leite em pó",
      preco: 0
    },

    {
      id: "granola",
      nome: "Granola",
      preco: 0
    },

    {
      id: "confetes",
      nome: "Confetes",
      preco: 0
    },

    {
      id: "chocoball",
      nome: "Chocoball",
      preco: 0
    },

    {
      id: "sucrilhos",
      nome: "Sucrilhos",
      preco: 0
    },

    {
      id: "pacoca",
      nome: "Paçoca",
      preco: 0
    },

    {
      id: "amendoim",
      nome: "Amendoim Triturado",
      preco: 0
    },

    {
      id: "gotas-chocolate",
      nome: "Gotas de Chocolate",
      preco: 0
    },

    {
      id: "jujuba",
      nome: "Jujuba",
      preco: 0
    },

    {
      id: "granulado",
      nome: "Granulado",
      preco: 0
    }

  ],

  coberturas: [

    {
      id: "leite-condensado",
      nome: "Leite condensado",
      preco: 0
    },

    {
      id: "morango",
      nome: "Cob. de morango",
      preco: 0
    },

    {
      id: "chocolate",
      nome: "Cob. de chocolate",
      preco: 0
    },

    {
      id: "caramelo",
      nome: "Cob. de caramelo",
      preco: 0
    },

    {
      id: "mel",
      nome: "Cob. de mel",
      preco: 0
    },

    {
      id: "maracuja",
      nome: "Cob. de maracujá",
      preco: 0
    },

    {
      id: "banana-caramelizada",
      nome: "Cob. de banana caramelizada",
      preco: 0
    }

  ],

  extras: [

    {
      id: "bis",
      nome: "Bis",
      preco: 2.00
    }

  ]

};

// ============================================================
// BARCAS
// ============================================================

const tamanhosBarca = [

  {
    id: "barca-pequena",
    nome: "BARCA PEQUENA",
    preco: 18.00
  },

  {
    id: "barca-media",
    nome: "BARCA MEDIA",
    preco: 25.00
  },

  {
    id: "barca-grande",
    nome: "BARCA GRANDE",
    preco: 40.00
  }

];

// ============================================================
// ESTADO
// ============================================================

let categoriaAtual = "todos";

let carrinho =
  carregarCarrinho();

let produtoSelecionado = null;

let toastTimer = null;

// ============================================================
// CARRINHO
// ============================================================

function carregarCarrinho() {

  try {

    const salvo =
      localStorage.getItem(
        STORAGE_KEY
      );

    if (!salvo) {
      return [];
    }

    const dados =
      JSON.parse(salvo);

    if (!Array.isArray(dados)) {
      return [];
    }

    return dados

      .filter(
        item =>
          item &&
          item.chave &&
          item.produtoId
      )

      .map(item => ({

        chave:
          String(item.chave),

        produtoId:
          Number(item.produtoId),

        nome:
          String(item.nome || ""),

        preco:
          Number(item.preco) || 0,

        imagem:
          String(item.imagem || ""),

        quantidade:
          Math.max(
            1,
            Number(item.quantidade) || 1
          ),

        complementos:
          Array.isArray(
            item.complementos
          )
            ? item.complementos
            : [],

        adicionalTotal:
          Number(
            item.adicionalTotal
          ) || 0

      }));

  } catch (erro) {

    console.warn(
      "Carrinho salvo inválido. Carrinho reiniciado.",
      erro
    );

    localStorage.removeItem(
      STORAGE_KEY
    );

    return [];
  }

}

// ============================================================
// SALVAR CARRINHO
// ============================================================

function salvarCarrinho() {

  try {

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(carrinho)
    );

  } catch (erro) {

    console.error(
      "Não foi possível salvar o carrinho:",
      erro
    );

  }

  atualizarBarraCarrinho();

}

// ============================================================
// CHAVE DOS COMPLEMENTOS
// ============================================================

function chaveComplementos(lista) {

  return lista

    .map(item => {

      const quantidade =
        Number(item.quantidade) || 1;

      return `${item.id}:${quantidade}`;

    })

    .sort()

    .join("|");

}

// ============================================================
// ADICIONAR AO CARRINHO
// ============================================================

function adicionarAoCarrinho(
  produto,
  selecionados = [],
  precoFinal = null
) {

  if (
    !produto ||
    !produto.id
  ) {
    return;
  }

  const adicionais =
    Array.isArray(selecionados)

      ? selecionados

          .filter(Boolean)

          .map(item => ({

            id:
              String(item.id),

            nome:
              String(item.nome),

            preco:
              Number(item.preco) || 0,

            quantidade:
              Math.max(
                1,
                Number(item.quantidade) || 1
              ),

            grupo:
              String(item.grupo || "")

          }))

      : [];

  const adicionalTotal =
    adicionais.reduce(
      (total, item) =>
        total +
        (
          item.preco *
          item.quantidade
        ),
      0
    );

  const valorProduto =
    precoFinal !== null
      ? Number(precoFinal)
      : Number(produto.preco) || 0;

  const chave =
    `${produto.id}|${valorProduto}|${chaveComplementos(adicionais)}`;

  const existente =
    carrinho.find(
      item =>
        item.chave === chave
    );

  if (existente) {

    existente.quantidade =
      Number(
        existente.quantidade || 0
      ) + 1;

  } else {

    carrinho.push({

      chave,

      produtoId:
        Number(produto.id),

      nome:
        String(produto.nome),

      preco:
        valorProduto,

      imagem:
        String(produto.imagem || ""),

      quantidade:
        1,

      complementos:
        adicionais,

      adicionalTotal

    });

  }

  salvarCarrinho();

  renderizarCarrinho();

  atualizarBarraCarrinho();

  mostrarToast(
    "Pedido adicionado ao carrinho ✓"
  );

}

// ============================================================
// QUANTIDADE DO CARRINHO
// ============================================================

function alterarQuantidade(
  chave,
  delta
) {

  const item =
    carrinho.find(
      produto =>
        produto.chave === chave
    );

  if (!item) {
    return;
  }

  item.quantidade += delta;

  if (
    item.quantidade <= 0
  ) {

    carrinho =
      carrinho.filter(
        produto =>
          produto.chave !== chave
      );

  }

  salvarCarrinho();

  renderizarCarrinho();

}

// ============================================================
// REMOVER
// ============================================================

function removerDoCarrinho(
  chave
) {

  carrinho =
    carrinho.filter(
      item =>
        item.chave !== chave
    );

  salvarCarrinho();

  renderizarCarrinho();

}

// ============================================================
// LIMPAR
// ============================================================

function limparCarrinho() {

  carrinho = [];

  salvarCarrinho();

  renderizarCarrinho();

}

// ============================================================
// PREÇO
// ============================================================

function formatarPreco(
  valor
) {

  return Number(
    valor
  ).toLocaleString(
    "pt-BR",
    {
      style: "currency",
      currency: "BRL"
    }
  );

}

// ============================================================
// IMAGENS
// ============================================================

function imagemFallbackHTML(
  emoji = "🍔"
) {

  return `

    <div
      class="product-image product-image--fallback"
      aria-hidden="true"
    >
      ${emoji}
    </div>

  `;

}

function imagemProdutoHTML(
  produto,
  classe = "product-image"
) {

  return `

    <div class="${classe}">

      <img
        src="${escapeAttr(produto.imagem)}"
        alt="${escapeHTML(produto.nome)}"
        data-local-image
      >

    </div>

  `;

}

// ============================================================
// CATEGORIAS
// ============================================================

function renderizarCategorias() {

  const el =
    document.getElementById(
      "categories"
    );

  if (!el) {
    return;
  }

  el.innerHTML =
    categorias

      .map(cat => `

        <button
          class="category-btn ${
            cat.id === categoriaAtual
              ? "active"
              : ""
          }"
          type="button"
          data-category="${cat.id}"
        >
          ${cat.nome}
        </button>

      `)

      .join("");

}

// ============================================================
// PRODUTOS
// ============================================================

function renderizarProdutos() {

  const el =
    document.getElementById(
      "products"
    );

  if (!el) {
    return;
  }

  const lista =
    categoriaAtual === "todos"
      ? produtos
      : produtos.filter(
          produto =>
            produto.categoria ===
            categoriaAtual
        );

  const count =
    document.getElementById(
      "productCount"
    );

  if (count) {

    count.textContent =
      `${lista.length} ${
        lista.length === 1
          ? "item"
          : "itens"
      }`;

  }

  if (!lista.length) {

    el.innerHTML = `

      <div
        class="cart-empty"
        style="grid-column:1/-1"
      >
        Nenhum produto nesta categoria.
      </div>

    `;

    return;
  }

  el.innerHTML =
    lista

      .map(produto => `

        <article class="product-card">

          ${imagemProdutoHTML(produto)}

          <div class="product-content">

            <h3 class="product-name">
              ${escapeHTML(produto.nome)}
            </h3>

            <p class="product-description">
              ${escapeHTML(produto.descricao)}
            </p>

            <div class="product-footer">

              <strong class="product-price">

                ${
                  produto.id === 6
                    ? "A partir de R$ 18,00"
                    : formatarPreco(produto.preco)
                }

              </strong>

              <button
                class="add-btn"
                type="button"
                data-add="${produto.id}"
              >
                ADICIONAR
              </button>

            </div>

          </div>

        </article>

      `)

      .join("");

}

// ============================================================
// FALLBACK DE IMAGEM
// ============================================================

document.addEventListener(
  "error",
  event => {

    const image =
      event.target;

    if (
      !image ||
      image.tagName !== "IMG" ||
      !image.hasAttribute(
        "data-local-image"
      )
    ) {
      return;
    }

    const wrapper =
      image.parentElement;

    if (
      !wrapper ||
      wrapper.dataset.fallbackApplied === "1"
    ) {
      return;
    }

    wrapper.dataset.fallbackApplied =
      "1";

    const produto =
      produtos.find(
        item =>
          item.imagem ===
          image.getAttribute("src")
      );

    const emoji =
      produto?.categoria === "acai"
        ? "🍇"
        : produto?.categoria === "bebidas"
          ? "🥤"
          : produto?.categoria === "sobremesas"
            ? "🍫"
            : "🍔";

    wrapper.classList.add(
      "product-image--fallback"
    );

    image.remove();

    wrapper.textContent =
      emoji;

  },
  true
);

// ============================================================
// BARRA DO CARRINHO
// ============================================================

function atualizarBarraCarrinho() {

  const quantidade =
    carrinho.reduce(
      (total, item) =>
        total + item.quantidade,
      0
    );

  const total =
    carrinho.reduce(
      (sum, item) =>
        sum +
        (
          (
            item.preco +
            item.adicionalTotal
          ) *
          item.quantidade
        ),
      0
    );

  const count =
    document.getElementById(
      "cartCount"
    );

  const totalEl =
    document.getElementById(
      "cartTotal"
    );

  if (count) {
    count.textContent =
      quantidade;
  }

  if (totalEl) {
    totalEl.textContent =
      formatarPreco(total);
  }

}

// ============================================================
// RENDERIZAR CARRINHO
// ============================================================

function renderizarCarrinho() {

  const itemsEl =
    document.getElementById(
      "cartItems"
    );

  const summaryEl =
    document.getElementById(
      "cartSummary"
    );

  if (
    !itemsEl ||
    !summaryEl
  ) {
    return;
  }

  if (!carrinho.length) {

    itemsEl.innerHTML = `

      <div class="cart-empty">

        Seu carrinho está vazio.<br>

        Escolha algo delicioso no cardápio. 🍔

      </div>

    `;

    summaryEl.innerHTML = "";

    return;
  }

  itemsEl.innerHTML =
    carrinho

      .map(item => `

        <div class="cart-item">

          <div class="cart-item__image">

            <img
              src="${escapeAttr(item.imagem)}"
              alt=""
              onerror="this.style.display='none'"
            >

          </div>

          <div>

            <div class="cart-item__name">
              ${escapeHTML(item.nome)}
            </div>

            ${
              item.complementos?.length
                ? `

                  <div class="cart-item__details">

                    ${item.complementos
                      .map(c => {

                        const qtd =
                          Number(c.quantidade) || 1;

                        const textoQtd =
                          qtd > 1
                            ? `${qtd}x `
                            : "";

                        return `

                          ${textoQtd}
                          ${escapeHTML(c.nome)}

                          ${
                            c.preco > 0
                              ? ` (+${formatarPreco(c.preco)})`
                              : ""
                          }

                        `;

                      })
                      .join(", ")}

                  </div>

                `
                : ""
            }

            <div class="qty">

              <button
                type="button"
                data-qty="${escapeAttr(item.chave)}"
                data-delta="-1"
                aria-label="Diminuir"
              >
                −
              </button>

              <span>
                ${item.quantidade}
              </span>

              <button
                type="button"
                data-qty="${escapeAttr(item.chave)}"
                data-delta="1"
                aria-label="Aumentar"
              >
                +
              </button>

            </div>

            <button
              class="remove-btn"
              type="button"
              data-remove="${escapeAttr(item.chave)}"
            >
              Remover
            </button>

          </div>

          <div class="cart-item__price">

            ${formatarPreco(
              (
                item.preco +
                item.adicionalTotal
              ) *
              item.quantidade
            )}

          </div>

        </div>

      `)

      .join("");

  const subtotal =
    carrinho.reduce(
      (sum, item) =>
        sum +
        (
          (
            item.preco +
            item.adicionalTotal
          ) *
          item.quantidade
        ),
      0
    );

  summaryEl.innerHTML = `

    <div class="summary-line">

      <span>Itens</span>

      <strong>
        ${
          carrinho.reduce(
            (n, i) =>
              n + i.quantidade,
            0
          )
        }
      </strong>

    </div>

    <div class="summary-line total">

      <span>Total</span>

      <strong>
        ${formatarPreco(subtotal)}
      </strong>

    </div>

    <button
      class="primary-btn checkout-btn"
      type="button"
      id="checkoutButton"
    >
      FINALIZAR PEDIDO
    </button>

  `;

}

// ============================================================
// BOTÕES DE ADICIONAR
// ============================================================

function configurarBotoesAdicionar() {

  document
    .querySelectorAll(
      "button[data-add]"
    )
    .forEach(botao => {

      if (
        botao.dataset.bound === "1"
      ) {
        return;
      }

      botao.dataset.bound =
        "1";

      botao.addEventListener(
        "click",
        event => {

          event.preventDefault();

          event.stopPropagation();

          abrirProduto(
            Number(
              botao.dataset.add
            )
          );

        }
      );

    });

}

// ============================================================
// MODAIS
// ============================================================

function abrirModal(id) {

  const modal =
    document.getElementById(id);

  if (!modal) {
    return;
  }

  modal.classList.add(
    "is-open"
  );

  modal.setAttribute(
    "aria-hidden",
    "false"
  );

  document.body.classList.add(
    "modal-open"
  );

}

function fecharModal(id) {

  const modal =
    document.getElementById(id);

  if (!modal) {
    return;
  }

  modal.classList.remove(
    "is-open"
  );

  modal.setAttribute(
    "aria-hidden",
    "true"
  );

  if (
    !document.querySelector(
      ".modal.is-open"
    )
  ) {

    document.body.classList.remove(
      "modal-open"
    );

  }

}

// ============================================================
// HTML DE OPÇÃO
// ============================================================

function optionHTML(
  item,
  tipo = "checkbox"
) {

  return `

    <label class="option">

      <input
        type="${tipo}"
        value="${escapeAttr(item.id)}"
        data-option
      >

      <span class="option-name">
        ${escapeHTML(item.nome)}
      </span>

      <span class="option-price">

        ${
          item.preco
            ? `+ ${formatarPreco(item.preco)}`
            : "GRÁTIS"
        }

      </span>

    </label>

  `;

}

// ============================================================
// HTML DE QUANTIDADE
// ============================================================

function quantidadeOptionHTML(
  item,
  grupo
) {

  return `

    <div
      class="option option-quantity"
      data-quantity-item="${escapeAttr(item.id)}"
      data-grupo="${escapeAttr(grupo)}"
    >

      <div class="option-quantity__info">

        <span class="option-name">
          ${escapeHTML(item.nome)}
        </span>

        <span class="option-price">

          ${
            item.preco
              ? `+ ${formatarPreco(item.preco)}`
              : "GRÁTIS"
          }

        </span>

      </div>

      <div class="qty option-qty">

        <button
          type="button"
          data-option-minus="${escapeAttr(item.id)}"
          data-grupo="${escapeAttr(grupo)}"
        >
          −
        </button>

        <span
          data-option-count="${escapeAttr(item.id)}"
          data-grupo="${escapeAttr(grupo)}"
        >
          0
        </span>

        <button
          type="button"
          data-option-plus="${escapeAttr(item.id)}"
          data-grupo="${escapeAttr(grupo)}"
        >
          +
        </button>

      </div>

    </div>

  `;

}

// ============================================================
// TÍTULO DE GRUPO
// ============================================================

function tituloGrupo(
  nome,
  contador
) {

  return `

    <div class="option-title">

      <span>
        ${escapeHTML(nome)}
      </span>

      <span>
        ${escapeHTML(contador)}
      </span>

    </div>

  `;

}

// ============================================================
// ABRIR PRODUTO
// ============================================================

function abrirProduto(id) {

  const produto =
    produtos.find(
      item =>
        item.id === Number(id)
    );

  if (!produto) {
    return;
  }

  produtoSelecionado =
    produto;

  // ==========================================================
  // BARCA
  // ==========================================================

  if (produto.id === 6) {

    abrirModalBarca(
      produto
    );

    return;
  }

  // ==========================================================
  // AÇAÍ
  // ==========================================================

  if (
    produto.categoria === "acai"
  ) {

    abrirModalAcai(
      produto
    );

    return;
  }

  // ==========================================================
  // PRODUTOS NORMAIS
  // ==========================================================

  const gruposGratis =
    complementos.filter(
      item =>
        item.preco === 0
    );

  const gruposPagos =
    complementos.filter(
      item =>
        item.preco > 0
    );

  const modalProduct =
    document.getElementById(
      "modalProduct"
    );

  if (!modalProduct) {
    return;
  }

  modalProduct.innerHTML = `

    ${imagemProdutoHTML(
      produto,
      "modal-product-image"
    )}

    <div class="modal-product-body">

      <h2 id="modalProductName">
        ${escapeHTML(produto.nome)}
      </h2>

      <p class="modal-product-description">
        ${escapeHTML(produto.descricao)}
      </p>

      <div class="modal-product-price">
        ${formatarPreco(produto.preco)}
      </div>

      <div class="option-group">

        ${tituloGrupo(
          "ESCOLHA SEUS COMPLEMENTOS",
          "OPCIONAIS"
        )}

        <div class="option-list">

          ${
            gruposGratis
              .map(item =>
                optionHTML(
                  item,
                  "checkbox"
                )
              )
              .join("")
          }

        </div>

      </div>

      <div class="option-group">

        ${tituloGrupo(
          "ADICIONAIS",
          "OPCIONAIS"
        )}

        <div class="option-list">

          ${
            gruposPagos
              .map(item =>
                optionHTML(
                  item,
                  "checkbox"
                )
              )
              .join("")
          }

        </div>

      </div>

      <div class="modal-actions">

        <button
          class="secondary-btn"
          type="button"
          data-close="product"
        >
          CANCELAR
        </button>

        <button
          class="primary-btn"
          type="button"
          id="addModalButton"
        >
          ADICIONAR AO CARRINHO
        </button>

      </div>

    </div>

  `;

  abrirModal(
    "productModal"
  );

  const addModalButton =
    document.getElementById(
      "addModalButton"
    );

  if (addModalButton) {

    addModalButton.addEventListener(
      "click",
      () => {

        const selecionados =
          [
            ...document.querySelectorAll(
              "#modalProduct [data-option]:checked"
            )
          ]

            .map(input =>
              complementos.find(
                item =>
                  String(item.id) ===
                  String(input.value)
              )
            )

            .filter(Boolean);

        adicionarAoCarrinho(
          produto,
          selecionados
        );

        produtoSelecionado =
          null;

        fecharModal(
          "productModal"
        );

        renderizarCarrinho();

        atualizarBarraCarrinho();

        abrirModal(
          "cartModal"
        );

      }
    );

  }

}

// ============================================================
// MODAL DE AÇAÍ
// ============================================================

function abrirModalAcai(
  produto
) {

  const modalProduct =
    document.getElementById(
      "modalProduct"
    );

  if (!modalProduct) {
    return;
  }

  modalProduct.innerHTML = `

    ${imagemProdutoHTML(
      produto,
      "modal-product-image"
    )}

    <div class="modal-product-body">

      <h2 id="modalProductName">
        ${escapeHTML(produto.nome)}
      </h2>

      <p class="modal-product-description">
        ${escapeHTML(produto.descricao)}
      </p>

      <div class="modal-product-price">
        ${formatarPreco(produto.preco)}
      </div>


      <!-- =====================================================
           CONSUMO
      ====================================================== -->

      <div class="option-group">

        ${tituloGrupo(
          "COMO VOCÊ VAI CONSUMIR?",
          "ESCOLHA 1"
        )}

        <div class="option-list">

          <label class="option">

            <input
              type="radio"
              name="tipoConsumo"
              value="embalado"
              checked
              data-tipo-consumo
            >

            <span class="option-name">
              🥡 Embalado para levar
            </span>

            <span class="option-price">
              GRÁTIS
            </span>

          </label>

          <label class="option">

            <input
              type="radio"
              name="tipoConsumo"
              value="loja"
              data-tipo-consumo
            >

            <span class="option-name">
              🍽️ Comer na loja
            </span>

            <span class="option-price">
              GRÁTIS
            </span>

          </label>

        </div>

      </div>


      <!-- =====================================================
           PROPORÇÃO
      ====================================================== -->

      <div class="option-group">

        ${tituloGrupo(
          "OPÇÕES",
          "ESCOLHA 1"
        )}

        <div class="option-list">

          ${
            montagemAcai.proporcao
              .map(
                item => `

                  <label class="option">

                    <input
                      type="radio"
                      name="proporcaoAcai"
                      value="${escapeAttr(item.id)}"
                      data-proporcao
                      ${
                        item.id ===
                        "mais-acai"
                          ? "checked"
                          : ""
                      }
                    >

                    <span class="option-name">
                      ${escapeHTML(item.nome)}
                    </span>

                    <span class="option-price">
                      GRATUITO
                    </span>

                  </label>

                `
              )
              .join("")
          }

        </div>

      </div>


      <!-- =====================================================
           CREMES
           AGORA PODE MARCAR E DESMARCAR
      ====================================================== -->

      <div class="option-group">

        ${tituloGrupo(
          "CREMES",
          "0/1"
        )}

        <div class="option-list">

          ${
            montagemAcai.cremes
              .map(
                item => `

                  <label class="option">

                    <input
                      type="checkbox"
                      value="${escapeAttr(item.id)}"
                      data-creme-option
                    >

                    <span class="option-name">
                      ${escapeHTML(item.nome)}
                    </span>

                    <span class="option-price">

                      ${
                        item.preco
                          ? `+ ${formatarPreco(item.preco)}`
                          : "GRÁTIS"
                      }

                    </span>

                  </label>

                `
              )
              .join("")
          }

        </div>

      </div>


      <!-- =====================================================
           INGREDIENTES
      ====================================================== -->

      <div
        class="option-group"
        data-limit-group="ingredientes"
        data-limit="4"
      >

        ${tituloGrupo(
          "INGREDIENTES",
          "0/4"
        )}

        <div class="option-list">

          ${
            montagemAcai.ingredientes
              .map(item =>
                quantidadeOptionHTML(
                  item,
                  "ingredientes"
                )
              )
              .join("")
          }

        </div>

      </div>


      <!-- =====================================================
           COBERTURAS
      ====================================================== -->

      <div
        class="option-group"
        data-limit-group="coberturas"
        data-limit="2"
      >

        ${tituloGrupo(
          "COBERTURAS",
          "0/2"
        )}

        <div class="option-list">

          ${
            montagemAcai.coberturas
              .map(item =>
                quantidadeOptionHTML(
                  item,
                  "coberturas"
                )
              )
              .join("")
          }

        </div>

      </div>


      <!-- =====================================================
           EXTRAS
      ====================================================== -->

      <div
        class="option-group"
        data-limit-group="extras"
        data-limit="6"
      >

        ${tituloGrupo(
          "EXTRAS",
          "0/6"
        )}

        <div class="option-list">

          ${
            montagemAcai.extras
              .map(item =>
                quantidadeOptionHTML(
                  item,
                  "extras"
                )
              )
              .join("")
          }

        </div>

      </div>


      <div class="modal-actions">

        <button
          class="secondary-btn"
          type="button"
          data-close="product"
        >
          CANCELAR
        </button>

        <button
          class="primary-btn"
          type="button"
          id="addAcaiButton"
        >
          ADICIONAR AO CARRINHO
        </button>

      </div>

    </div>

  `;

  abrirModal(
    "productModal"
  );

  configurarContadoresMontagem();

  configurarCremes();

  const addButton =
    document.getElementById(
      "addAcaiButton"
    );

  if (!addButton) {
    return;
  }

  addButton.addEventListener(
    "click",
    () => {

      const selecionados =
        coletarMontagemAcai();

      adicionarAoCarrinho(
        produto,
        selecionados
      );

      produtoSelecionado =
        null;

      fecharModal(
        "productModal"
      );

      renderizarCarrinho();

      atualizarBarraCarrinho();

      abrirModal(
        "cartModal"
      );

    }
  );

}

// ============================================================
// CREMES
// MARCAR / DESMARCAR
// LIMITE DE 1
// ============================================================

function configurarCremes() {

  const cremes =
    document.querySelectorAll(
      "#modalProduct [data-creme-option]"
    );

  cremes.forEach(
    creme => {

      creme.addEventListener(
        "change",
        () => {

          // Se desmarcou, não faz mais nada.
          if (!creme.checked) {

            atualizarContadorCreme();

            return;
          }

          // Se marcou, desmarca todos os outros.
          cremes.forEach(
            outro => {

              if (
                outro !== creme
              ) {

                outro.checked =
                  false;

              }

            }
          );

          atualizarContadorCreme();

        }
      );

    }
  );

}

// ============================================================
// CONTADOR DO CREME
// ============================================================

function atualizarContadorCreme() {

  const total =
    document.querySelectorAll(
      "#modalProduct [data-creme-option]:checked"
    ).length;

  const grupos =
    document.querySelectorAll(
      "#modalProduct .option-group"
    );

  grupos.forEach(
    grupo => {

      const titulo =
        grupo.querySelector(
          ".option-title"
        );

      if (!titulo) {
        return;
      }

      const nome =
        titulo
          .querySelector(
            "span:first-child"
          );

      const contador =
        titulo
          .querySelector(
            "span:last-child"
          );

      if (
        nome &&
        contador &&
        nome.textContent
          .trim()
          .toUpperCase() ===
          "CREMES"
      ) {

        contador.textContent =
          `${total}/1`;

      }

    }
  );

}

// ============================================================
// CONTADORES DA MONTAGEM
// ============================================================

function configurarContadoresMontagem() {

  document
    .querySelectorAll(
      "[data-option-plus]"
    )
    .forEach(
      button => {

        button.addEventListener(
          "click",
          event => {

            event.preventDefault();

            const id =
              button.dataset.optionPlus;

            const grupo =
              button.dataset.grupo;

            alterarQuantidadeOpcao(
              id,
              grupo,
              1
            );

          }
        );

      }
    );

  document
    .querySelectorAll(
      "[data-option-minus]"
    )
    .forEach(
      button => {

        button.addEventListener(
          "click",
          event => {

            event.preventDefault();

            const id =
              button.dataset.optionMinus;

            const grupo =
              button.dataset.grupo;

            alterarQuantidadeOpcao(
              id,
              grupo,
              -1
            );

          }
        );

      }
    );

}

// ============================================================
// ALTERAR QUANTIDADE DE INGREDIENTE
// ============================================================

function alterarQuantidadeOpcao(
  id,
  grupo,
  delta
) {

  const counter =
    document.querySelector(
      `[data-option-count="${CSS.escape(id)}"][data-grupo="${CSS.escape(grupo)}"]`
    );

  if (!counter) {
    return;
  }

  const atual =
    Number(
      counter.textContent
    ) || 0;

  const limit =
    grupo === "ingredientes"
      ? 4
      : grupo === "coberturas"
        ? 2
        : grupo === "extras"
          ? 6
          : 99;

  const todosCounters =
    document.querySelectorAll(
      `[data-option-count][data-grupo="${CSS.escape(grupo)}"]`
    );

  const totalAtual =
    [...todosCounters].reduce(
      (sum, el) =>
        sum +
        (
          Number(
            el.textContent
          ) || 0
        ),
      0
    );

  // Impede ultrapassar o limite.
  if (
    delta > 0 &&
    totalAtual >= limit
  ) {

    mostrarToast(
      `Você pode escolher no máximo ${limit} neste grupo.`
    );

    return;
  }

  const novo =
    Math.max(
      0,
      Math.min(
        atual + delta,
        limit
      )
    );

  counter.textContent =
    novo;

  atualizarContadorGrupo(
    grupo,
    limit
  );

}

// ============================================================
// ATUALIZAR CONTADOR DO GRUPO
// ============================================================

function atualizarContadorGrupo(
  grupo,
  limit
) {

  const counters =
    document.querySelectorAll(
      `[data-option-count][data-grupo="${CSS.escape(grupo)}"]`
    );

  const total =
    [...counters].reduce(
      (sum, el) =>
        sum +
        (
          Number(
            el.textContent
          ) || 0
        ),
      0
    );

  const group =
    document.querySelector(
      `[data-limit-group="${CSS.escape(grupo)}"]`
    );

  if (!group) {
    return;
  }

  const title =
    group.querySelector(
      ".option-title"
    );

  if (!title) {
    return;
  }

  const spans =
    title.querySelectorAll(
      "span"
    );

  if (
    spans.length >= 2
  ) {

    spans[1].textContent =
      `${total}/${limit}`;

  }

}

// ============================================================
// COLETAR MONTAGEM DO AÇAÍ
// ============================================================

function coletarMontagemAcai() {

  const selecionados = [];

  // ==========================================================
  // PROPORÇÃO
  // ==========================================================

  const proporcao =
    document.querySelector(
      "#modalProduct [data-proporcao]:checked"
    );

  if (proporcao) {

    const item =
      montagemAcai.proporcao.find(
        x =>
          x.id ===
          proporcao.value
      );

    if (item) {

      selecionados.push({

        id:
          `proporcao-${item.id}`,

        nome:
          `Opção: ${item.nome}`,

        preco:
          0,

        quantidade:
          1,

        grupo:
          "proporcao"

      });

    }

  }

  // ==========================================================
  // CREME
  // AGORA USA data-creme-option
  // ==========================================================

  const creme =
    document.querySelector(
      "#modalProduct [data-creme-option]:checked"
    );

  if (creme) {

    const item =
      montagemAcai.cremes.find(
        x =>
          String(x.id) ===
          String(creme.value)
      );

    if (item) {

      selecionados.push({

        id:
          `creme-${item.id}`,

        nome:
          `Creme: ${item.nome}`,

        preco:
          item.preco,

        quantidade:
          1,

        grupo:
          "creme"

      });

    }

  }

  // ==========================================================
  // INGREDIENTES
  // ==========================================================

  montagemAcai.ingredientes
    .forEach(
      item => {

        const counter =
          document.querySelector(
            `[data-option-count="${CSS.escape(item.id)}"][data-grupo="ingredientes"]`
          );

        const quantidade =
          counter
            ? Number(
                counter.textContent
              ) || 0
            : 0;

        if (
          quantidade > 0
        ) {

          selecionados.push({

            id:
              `ingrediente-${item.id}`,

            nome:
              `Ingrediente: ${item.nome}`,

            preco:
              item.preco,

            quantidade,

            grupo:
              "ingredientes"

          });

        }

      }
    );

  // ==========================================================
  // COBERTURAS
  // ==========================================================

  montagemAcai.coberturas
    .forEach(
      item => {

        const counter =
          document.querySelector(
            `[data-option-count="${CSS.escape(item.id)}"][data-grupo="coberturas"]`
          );

        const quantidade =
          counter
            ? Number(
                counter.textContent
              ) || 0
            : 0;

        if (
          quantidade > 0
        ) {

          selecionados.push({

            id:
              `cobertura-${item.id}`,

            nome:
              `Cobertura: ${item.nome}`,

            preco:
              item.preco,

            quantidade,

            grupo:
              "coberturas"

          });

        }

      }
    );

  // ==========================================================
  // EXTRAS
  // ==========================================================

  montagemAcai.extras
    .forEach(
      item => {

        const counter =
          document.querySelector(
            `[data-option-count="${CSS.escape(item.id)}"][data-grupo="extras"]`
          );

        const quantidade =
          counter
            ? Number(
                counter.textContent
              ) || 0
            : 0;

        if (
          quantidade > 0
        ) {

          selecionados.push({

            id:
              `extra-${item.id}`,

            nome:
              `Extra: ${item.nome}`,

            preco:
              item.preco,

            quantidade,

            grupo:
              "extras"

          });

        }

      }
    );

  // ==========================================================
  // CONSUMO
  // ==========================================================

  const tipoConsumo =
    document.querySelector(
      "#modalProduct [data-tipo-consumo]:checked"
    );

  if (tipoConsumo) {

    const nomeConsumo =
      tipoConsumo.value === "loja"
        ? "Comer na loja"
        : "Embalado para levar";

    selecionados.push({

      id:
        `consumo-${tipoConsumo.value}`,

      nome:
        nomeConsumo,

      preco:
        0,

      quantidade:
        1,

      grupo:
        "tipo-consumo"

    });

  }

  return selecionados;

}

// ============================================================
// MODAL DA BARCA
// ============================================================

function abrirModalBarca(
  produto
) {

  const modalProduct =
    document.getElementById(
      "modalProduct"
    );

  if (!modalProduct) {
    return;
  }

  modalProduct.innerHTML = `

    ${imagemProdutoHTML(
      produto,
      "modal-product-image"
    )}

    <div class="modal-product-body">

      <h2>
        ${escapeHTML(produto.nome)}
      </h2>

      <p class="modal-product-description">
        ${escapeHTML(produto.descricao)}
      </p>

      <div class="option-group">

        ${tituloGrupo(
          "TAMANHOS",
          "ESCOLHA 1"
        )}

        <div class="option-list">

          ${
            tamanhosBarca
              .map(
                (item, index) => `

                  <label class="option">

                    <input
                      type="radio"
                      name="tamanhoBarca"
                      value="${escapeAttr(item.id)}"
                      data-barca-size
                      ${
                        index === 0
                          ? "checked"
                          : ""
                      }
                    >

                    <span class="option-name">
                      ${escapeHTML(item.nome)}
                    </span>

                    <span class="option-price">
                      ${formatarPreco(item.preco)}
                    </span>

                  </label>

                `
              )
              .join("")
          }

        </div>

      </div>

      <div
        class="barca-price-preview"
        id="barcaPricePreview"
      >
        ${formatarPreco(
          tamanhosBarca[0].preco
        )}
      </div>

      <div class="modal-actions">

        <button
          class="secondary-btn"
          type="button"
          data-close="product"
        >
          CANCELAR
        </button>

        <button
          class="primary-btn"
          type="button"
          id="addBarcaButton"
        >
          ADICIONAR AO CARRINHO
        </button>

      </div>

    </div>

  `;

  abrirModal(
    "productModal"
  );

  document
    .querySelectorAll(
      "#modalProduct [data-barca-size]"
    )
    .forEach(
      radio => {

        radio.addEventListener(
          "change",
          () => {

            const tamanho =
              tamanhosBarca.find(
                item =>
                  item.id ===
                  radio.value
              );

            const preview =
              document.getElementById(
                "barcaPricePreview"
              );

            if (
              tamanho &&
              preview
            ) {

              preview.textContent =
                formatarPreco(
                  tamanho.preco
                );

            }

          }
        );

      }
    );

  const addButton =
    document.getElementById(
      "addBarcaButton"
    );

  if (!addButton) {
    return;
  }

  addButton.addEventListener(
    "click",
    () => {

      const radio =
        document.querySelector(
          "#modalProduct [data-barca-size]:checked"
        );

      if (!radio) {

        mostrarToast(
          "Escolha o tamanho da barca."
        );

        return;
      }

      const tamanho =
        tamanhosBarca.find(
          item =>
            item.id ===
            radio.value
        );

      if (!tamanho) {
        return;
      }

      const selecionados = [

        {

          id:
            `barca-${tamanho.id}`,

          nome:
            tamanho.nome,

          preco:
            0,

          quantidade:
            1,

          grupo:
            "tamanho-barca"

        }

      ];

      adicionarAoCarrinho(
        produto,
        selecionados,
        tamanho.preco
      );

      produtoSelecionado =
        null;

      fecharModal(
        "productModal"
      );

      renderizarCarrinho();

      atualizarBarraCarrinho();

      abrirModal(
        "cartModal"
      );

    }
  );

}

// ============================================================
// CHECKOUT
// ============================================================

function montarMensagemWhatsApp() {

  const linhas = [];

  linhas.push(
    "🍇 *NOVO PEDIDO - KOMA SMASH HOUSE*"
  );

  linhas.push("");

  carrinho.forEach(
    (item, index) => {

      const unitario =
        item.preco +
        item.adicionalTotal;

      linhas.push(
        `*${item.quantidade}x ${item.nome}* — ${formatarPreco(unitario * item.quantidade)}`
      );

      if (
        item.complementos?.length
      ) {

        linhas.push(
          "   *Montagem:*"
        );

        item.complementos
          .forEach(
            c => {

              const qtd =
                Number(
                  c.quantidade
                ) || 1;

              const precoTexto =
                c.preco > 0
                  ? ` (+${formatarPreco(c.preco)})`
                  : "";

              linhas.push(
                `   • ${
                  qtd > 1
                    ? `${qtd}x `
                    : ""
                }${c.nome}${precoTexto}`
              );

            }
          );

      }

      if (
        index <
        carrinho.length - 1
      ) {

        linhas.push("");

      }

    }
  );

  const total =
    carrinho.reduce(
      (sum, item) =>
        sum +
        (
          (
            item.preco +
            item.adicionalTotal
          ) *
          item.quantidade
        ),
      0
    );

  linhas.push("");

  linhas.push(
    `💰 *TOTAL: ${formatarPreco(total)}*`
  );

  linhas.push("");

  linhas.push(
    "Olá! Quero fazer este pedido. Aguardo a confirmação. 😊"
  );

  return linhas.join("\n");

}

// ============================================================
// FINALIZAR WHATSAPP
// ============================================================

function finalizarPedidoWhatsApp() {

  if (!carrinho.length) {

    mostrarToast(
      "Seu carrinho está vazio."
    );

    return;
  }

  if (
    !WHATSAPP ||
    WHATSAPP ===
      "5500000000000"
  ) {

    mostrarToast(
      "Configure o número do WhatsApp no script.js."
    );

    return;
  }

  const numero =
    WHATSAPP.replace(
      /\D/g,
      ""
    );

  const mensagem =
    montarMensagemWhatsApp();

  const url =
    `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

  window.open(
    url,
    "_blank",
    "noopener,noreferrer"
  );

}

function abrirCheckout() {

  finalizarPedidoWhatsApp();

}

// ============================================================
// EVENTOS
// ============================================================

document.addEventListener(
  "click",
  event => {

    // ========================================================
    // CATEGORIA
    // ========================================================

    const category =
      event.target.closest(
        "[data-category]"
      );

    if (category) {

      categoriaAtual =
        category.dataset.category;

      renderizarCategorias();

      renderizarProdutos();

      const menu =
        document.querySelector(
          ".menu-section"
        );

      if (menu) {

        window.scrollTo({

          top:
            menu.offsetTop - 10,

          behavior:
            "smooth"

        });

      }

      return;

    }

    // ========================================================
    // ADICIONAR
    // ========================================================

    const add =
      event.target.closest(
        "button[data-add]"
      );

    if (add) {

      event.preventDefault();

      event.stopPropagation();

      const produtoId =
        Number(
          add.getAttribute(
            "data-add"
          )
        );

      if (
        Number.isFinite(
          produtoId
        )
      ) {

        abrirProduto(
          produtoId
        );

      }

      return;

    }

    // ========================================================
    // QUANTIDADE DO CARRINHO
    // ========================================================

    const qty =
      event.target.closest(
        "[data-qty]"
      );

    if (qty) {

      alterarQuantidade(
        qty.dataset.qty,
        Number(
          qty.dataset.delta
        )
      );

      return;

    }

    // ========================================================
    // REMOVER
    // ========================================================

    const remove =
      event.target.closest(
        "[data-remove]"
      );

    if (remove) {

      removerDoCarrinho(
        remove.dataset.remove
      );

      return;

    }

    // ========================================================
    // FECHAR MODAL
    // ========================================================

    const close =
      event.target.closest(
        "[data-close]"
      );

    if (close) {

      fecharModal(

        close.dataset.close ===
          "product"

          ? "productModal"

          : close.dataset.close ===
              "cart"

            ? "cartModal"

            : "checkoutModal"

      );

      return;

    }

    // ========================================================
    // CARRINHO
    // ========================================================

    if (
      event.target.id ===
      "cartBar"
    ) {

      renderizarCarrinho();

      abrirModal(
        "cartModal"
      );

      return;

    }

    // ========================================================
    // CHECKOUT
    // ========================================================

    if (
      event.target.id ===
      "checkoutButton"
    ) {

      finalizarPedidoWhatsApp();

      return;

    }

    // ========================================================
    // DELIVERY
    // ========================================================

    if (
      event.target.id ===
      "deliveryChoice"
    ) {

      mostrarEntrega();

      return;

    }

    // ========================================================
    // RETIRADA
    // ========================================================

    if (
      event.target.id ===
      "pickupChoice"
    ) {

      mostrarRetirada();

      return;

    }

  }
);

// ============================================================
// TECLADO
// ============================================================

document.addEventListener(
  "keydown",
  event => {

    if (
      event.key ===
      "Escape"
    ) {

      document
        .querySelectorAll(
          ".modal.is-open"
        )
        .forEach(
          modal =>
            fecharModal(
              modal.id
            )
        );

    }

  }
);

// ============================================================
// STORAGE
// ============================================================

window.addEventListener(
  "storage",
  event => {

    if (
      event.key ===
      STORAGE_KEY
    ) {

      carrinho =
        carregarCarrinho();

      atualizarBarraCarrinho();

      renderizarCarrinho();

    }

  }
);

// ============================================================
// UTILITÁRIOS
// ============================================================

function escapeHTML(
  valor
) {

  return String(
    valor ?? ""
  ).replace(
    /[&<>"']/g,
    char => ({

      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"

    }[char])
  );

}

function escapeAttr(
  valor
) {

  return escapeHTML(
    valor
  );

}

// ============================================================
// TOAST
// ============================================================

function mostrarToast(
  mensagem
) {

  const toast =
    document.getElementById(
      "toast"
    );

  if (!toast) {
    return;
  }

  toast.textContent =
    mensagem;

  toast.classList.add(
    "show"
  );

  clearTimeout(
    toastTimer
  );

  toastTimer =
    setTimeout(
      () =>
        toast.classList.remove(
          "show"
        ),
      2400
    );

}

// ============================================================
// WHATSAPP
// ============================================================

function configurarWhatsApp() {

  const botao =
    document.getElementById(
      "whatsappButton"
    );

  if (!botao) {
    return;
  }

  if (
    !WHATSAPP ||
    WHATSAPP ===
      "5500000000000"
  ) {

    botao.style.display =
      "none";

    return;

  }

  botao.href =
    `https://wa.me/${WHATSAPP.replace(/\D/g, "")}`;

}

// ============================================================
// ENTREGA
// ============================================================

function mostrarEntrega() {

  if (
    typeof window.mostrarEntregaOriginal ===
    "function"
  ) {

    window.mostrarEntregaOriginal();

    return;

  }

  if (LINK_DELIVERY) {

    window.open(
      LINK_DELIVERY,
      "_blank",
      "noopener,noreferrer"
    );

  }

}

// ============================================================
// RETIRADA
// ============================================================

function mostrarRetirada() {

  if (LINK_MAPS) {

    window.open(
      LINK_MAPS,
      "_blank",
      "noopener,noreferrer"
    );

  }

}

// ============================================================
// INICIALIZAÇÃO
// ============================================================

function iniciar() {

  renderizarCategorias();

  renderizarProdutos();

  renderizarCarrinho();

  atualizarBarraCarrinho();

  configurarWhatsApp();

  configurarBotoesAdicionar();

}

iniciar();