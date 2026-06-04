import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


function App() {
  // 1. Dobrar Valores
  const numeros = [1, 2, 3, 4, 5];
  const dobro = numeros.map((numero) => numero * 2);

  // 2. Nomes Próprios
  const nomes = ["ana", "joao", "maria"];
  const nomesFormatados = nomes.map(
    (nome) => nome.charAt(0).toUpperCase() + nome.slice(1)
  );

  // 3. Desestruturação Simples
  const frutas = ["Maçã", "Banana"];
  const [f1, f2] = frutas;

  // 4. Troca de Variáveis
  let a = 1;
  let b = 2;
  [a, b] = [b, a];

  // 5. Objeto Pessoa
  const pessoa = { nome: "Ana", idade: 25 };
  const { nome } = pessoa;

  // 6. Map com Parâmetros
  const valores = ["X", "Y", "Z"];
  const valoresComIndice = valores.map(
    (valor, indice) => `Índice ${indice}: Valor ${valor}`
  );

  // 7. Conversão de String
  const numerosString = numeros.map((numero) => String(numero));

  // 8. Extrair Propriedade
  const cidades = [
    { nome: "São Paulo", populacao: 12300000 },
    { nome: "Rio de Janeiro", populacao: 6748000 },
    { nome: "Belo Horizonte", populacao: 2520000 },
  ];

  const nomesCidades = cidades.map((cidade) => cidade.nome);

  // 9. Desestruturação com Default
  const objetoVazio = {};
  const { cor = "preto" } = objetoVazio;

  // 10. Rest Operator Básico
  const lista = [10, 20, 30, 40];
  const [primeiro, ...outros] = lista;

  return (
    <div>
      <h1>Exercícios React - Map e Desestruturação</h1>

      <h2>1. Dobrar Valores</h2>
      <p>{dobro.join(", ")}</p>

      <h2>2. Nomes Próprios</h2>
      <p>{nomesFormatados.join(", ")}</p>

      <h2>3. Desestruturação Simples</h2>
      <p>f1: {f1}</p>
      <p>f2: {f2}</p>

      <h2>4. Troca de Variáveis</h2>
      <p>a: {a}</p>
      <p>b: {b}</p>

      <h2>5. Objeto Pessoa</h2>
      <p>Nome: {nome}</p>

      <h2>6. Map com Parâmetros</h2>
      {valoresComIndice.map((item, index) => (
        <p key={index}>{item}</p>
      ))}

      <h2>7. Conversão de String</h2>
      <p>{numerosString.join(", ")}</p>

      <h2>8. Extrair Propriedade</h2>
      <p>{nomesCidades.join(", ")}</p>

      <h2>9. Desestruturação com Default</h2>
      <p>Cor: {cor}</p>

      <h2>10. Rest Operator Básico</h2>
      <p>Primeiro: {primeiro}</p>
      <p>Outros: {outros.join(", ")}</p>
    </div>
  );
}

export default App;