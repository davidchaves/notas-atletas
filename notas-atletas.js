let atletas = [
  {
    nome: 'Cesar Abascal',
    notas: [10, 9.34, 8.42, 10, 7.88],
  },
  {
    nome: 'Fernando Puntel',
    notas: [8, 10, 10, 7, 9.33],
  },
  {
    nome: 'Daiane Jelinsky',
    notas: [7, 10, 9.5, 9.5, 8],
  },
  {
    nome: 'Bruno Castro',
    notas: [10, 10, 10, 9, 9.5],
  },
];

function exibirNotasAtletas(notas) {
  const asc = [...notas].sort((a, b) => a - b); //crescente
  const max = asc[asc.length - 1];
  const idxMax = asc.indexOf(max);

  return asc.slice(idxMax).concat(asc.slice(0, idxMax));
}

function calcularNotasAtletas(notas) {
  const asc = [...notas].sort((a, b) => a - b);
  const removeMaiorMenorNota = asc.slice(1, asc.length - 1);

  const soma = removeMaiorMenorNota.reduce((acc, nota) => {
    return acc + nota;
  }, 0);

  const total = soma / removeMaiorMenorNota.length;

  return total;
}

function imprimirResultados(atletas) {
  atletas.forEach(({ nome, notas }) => {
    const notasExibicao = exibirNotasAtletas(notas);
    const mediaNotas = calcularNotasAtletas(notas);

    console.log(`Atleta: ${nome}`);
    console.log(`Notas Obtidas: ${notasExibicao}`);
    console.log(
      `Média Válida: ${mediaNotas.toLocaleString('pt-BR', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 6,
      })}`
    );
    console.log('');
  });
}

imprimirResultados(atletas);
