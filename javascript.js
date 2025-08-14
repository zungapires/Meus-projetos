// declarando variaveis em javascript


// variaveis do tipo texto recebem aspas simples ou duplas
// string é o tipo de dado que representa texto
let mensagem = 'Bem-vindo ao JavaScript!';
let saudacao = "Olá, mundo!";
let nomeCompleto = "Maria Silva";
let nome = "João";

// variaveis do tipo numero não recebem aspas
// integer é um tipo de dado que representa números inteiros
let numeroInteiro = 42;
let idade = 30;
// float é um tipo de dado que representa números decimais
let preco = 19.99;
let altura = 1.75;

//variavel do tipo booleano
// boolean é um tipo de dado que representa verdadeiro ou falso
let ativo = true;
let concluido = false;
let aprovado = true;
let estudante = true;

// variaveis do tipo array
// array é um tipo de dado que representa uma lista de valores
let frutas = ['maçã', 'banana', 'laranja'];
// acessando elementos do array
let primeiraFruta = frutas[0]; // 'maçã'
let segundaFruta = frutas[1]; // 'banana'
let terceiraFruta = frutas[2]; // 'laranja'

// variaveis do tipo objeto
// objeto é um tipo de dado que representa uma coleção de propriedades
let pessoa = {cor: 'branca', idade: 30, nome: 'João'};
// acessando propriedades do objeto 
let corPessoa = pessoa.cor; // 'branca'
let idadePessoa = pessoa.idade; // 30
let nomePessoa = pessoa.nome; // 'João'

let carrouno = {
    marca: 'Fiat', cores:['preto',"azul"], ano: 2020, modelo: 'Uno'}
// acessando propriedades do objeto carrouno
let marcaCarrouno = carrouno.marca; // 'Fiat'



//variavel do tipo string

let texto = "Este é um exemplo de string.";
let textoComAspas = "Ela pode conter 'aspas simples' ou \"aspas duplas\".";
let textoMultiline = `Este é um exemplo de string
que ocupa várias linhas.       
Você pode usar crase para isso.`;


// concatenando strings
let nome1 = "João";

let sobrenome = "Silva";
let nomeESOBRENOME = nome1 + " " + sobrenome; // 'João Silva'

console.log(nomeESOBRENOME); // Exibe 'João Silva'