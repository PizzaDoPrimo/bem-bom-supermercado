// Lista de produtos da amostra.
// [código (= foto em img/), nome, detalhe, setor, preço, estoque, vendido por, preço antigo (oferta)]
// Preços e estoques são exemplos.
const SETORES = ["Hortifruti", "Açougue", "Padaria", "Frios e laticínios", "Mercearia", "Bebidas", "Limpeza", "Higiene"];
const PRODUTOS = [
  ["banana", "Banana prata", "Preço por kg", "Hortifruti", 6.99, 40, "kg", 8.49],
  ["maca", "Maçã gala", "Preço por kg", "Hortifruti", 11.9, 25, "kg"],
  ["laranja", "Laranja pera", "Preço por kg", "Hortifruti", 4.99, 50, "kg"],
  ["mamao", "Mamão papaia", "Preço por kg", "Hortifruti", 8.99, 18, "kg"],
  ["manga", "Manga", "Preço por kg", "Hortifruti", 7.49, 0, "kg"],
  ["limao", "Limão taiti", "Preço por kg", "Hortifruti", 5.99, 20, "kg"],
  ["tomate", "Tomate", "Preço por kg", "Hortifruti", 8.99, 30, "kg"],
  ["cebola", "Cebola", "Preço por kg", "Hortifruti", 4.79, 35, "kg"],
  ["batata", "Batata", "Preço por kg", "Hortifruti", 5.49, 45, "kg"],
  ["cenoura", "Cenoura", "Preço por kg", "Hortifruti", 5.99, 22, "kg"],
  ["alface", "Alface crespa", "Unidade", "Hortifruti", 3.49, 15, "un"],
  ["ovos", "Ovos", "Caixa com 6", "Hortifruti", 7.9, 24, "un"],
  ["picanha", "Picanha bovina", "Preço por kg", "Açougue", 79.9, 2.5, "kg", 94.9],
  ["moida", "Carne moída", "Preço por kg", "Açougue", 34.9, 15, "kg"],
  ["linguica", "Linguiça", "Preço por kg", "Açougue", 24.9, 12, "kg"],
  ["paofrances", "Pão francês", "Preço por kg", "Padaria", 16.9, 20, "kg"],
  ["paoforma", "Pão de forma integral", "Pacote 500 g", "Padaria", 11.49, 10, "un"],
  ["paoqueijo", "Pão de queijo", "Pacote 400 g", "Padaria", 13.9, 0, "un"],
  ["leite", "Leite integral", "Caixa 1 litro", "Frios e laticínios", 5.49, 60, "un", 6.29],
  ["mussarela", "Queijo mussarela", "Peça 500 g", "Frios e laticínios", 24.9, 14, "un"],
  ["presunto", "Presunto cozido", "Bandeja 200 g", "Frios e laticínios", 8.9, 16, "un"],
  ["manteiga", "Manteiga com sal", "200 g", "Frios e laticínios", 12.9, 18, "un"],
  ["iogurte", "Iogurte natural", "Pote 170 g", "Frios e laticínios", 3.79, 3, "un"],
  ["arroz", "Arroz branco tipo 1", "Pacote 5 kg", "Mercearia", 27.9, 40, "un", 32.9],
  ["feijao", "Feijão carioca", "Pacote 1 kg", "Mercearia", 7.99, 38, "un"],
  ["macarrao", "Macarrão espaguete", "Pacote 500 g", "Mercearia", 4.49, 42, "un"],
  ["oleo", "Óleo de soja", "Garrafa 900 ml", "Mercearia", 7.89, 36, "un"],
  ["acucar", "Açúcar cristal", "Pacote 2 kg", "Mercearia", 8.49, 30, "un"],
  ["cafe", "Café torrado", "Pacote 500 g", "Mercearia", 29.9, 20, "un", 34.9],
  ["condensado", "Leite condensado", "Lata 395 g", "Mercearia", 7.49, 25, "un"],
  ["biscoito", "Biscoito recheado", "Pacote 130 g", "Mercearia", 3.29, 50, "un"],
  ["chocolate", "Chocolate em barra", "90 g", "Mercearia", 8.99, 28, "un"],
  ["coca", "Coca-Cola", "Garrafa de vidro", "Bebidas", 5.99, 48, "un"],
  ["agua", "Água mineral sem gás", "Garrafa 500 ml", "Bebidas", 2.49, 72, "un"],
  ["suco", "Suco de laranja", "Garrafa 1 litro", "Bebidas", 11.9, 12, "un"],
  ["cerveja", "Cerveja pilsen", "Lata 350 ml", "Bebidas", 4.29, 96, "un"],
  ["detergente", "Detergente líquido", "500 ml", "Limpeza", 2.79, 40, "un"],
  ["sabaopo", "Sabão em pó", "Caixa 800 g", "Limpeza", 12.9, 22, "un"],
  ["esponja", "Esponja multiuso", "Unidade", "Limpeza", 1.99, 34, "un"],
  ["papel", "Papel higiênico", "Pacote com 12 rolos", "Higiene", 18.9, 26, "un", 22.9],
  ["sabonete", "Sabonete", "Barra 85 g", "Higiene", 2.99, 45, "un"],
  ["pasta", "Creme dental", "Tubo 90 g", "Higiene", 4.99, 30, "un"],
];
// Produtos com embalagem ilustrada da marca Bem Bom (arquivos img/emb-código.jpg).
const EMBALADOS = ["acucar", "arroz", "biscoito", "cafe", "cerveja", "chocolate", "condensado", "detergente", "esponja", "feijao", "iogurte", "leite", "macarrao", "manteiga", "mussarela", "oleo", "paoforma", "paoqueijo", "papel", "pasta", "presunto", "sabaopo", "sabonete", "suco"];
const MAIORES18 = ["cerveja"];
const CREDITOS = "Laranja e manga: Ivar Leidus, CC BY-SA 4.0. Tomate: Softeis, CC BY-SA 3.0. Cebola: OsvaldoGago, CC BY-SA 3.0. Alface: Geographer, CC BY 1.0. Banana: Augustus Binu, CC BY-SA 3.0. Maçã: Abhijit Tembhekar, CC BY 2.0. Mamão: Prathyush Thomas, GFDL 1.2. Feijão: Sanjay Acharya, CC BY-SA 4.0. Macarrão: Nnaluci, CC BY-SA 3.0. Carne moída: Rainer Zenz, CC BY-SA 3.0. Linguiça: Camila e Sérgio Paganini Staut, CC BY 2.0. Pão francês: Roosewelt Pinheiro/ABr, CC BY 3.0 BR. Pão de forma: FranHogan, CC BY-SA 4.0. Pão de queijo: Murilo Manzini, CC BY-SA 4.0. Coca-Cola: DYVER, CC BY-SA 4.0. As demais são de domínio público ou CC0.";
