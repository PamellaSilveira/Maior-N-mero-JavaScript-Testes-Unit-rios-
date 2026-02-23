function validar(n1, n2) {
  if (n1 === '' && n2 === '') {
    return 'Preencha os campos corretamente';
  }

  if (!n1) {
    return 'Preencha o primeiro campo corretamente';
  }

  if (!n2) {
    return 'Preencha o segundo campo corretamente';
  }

  if (isNaN(n1) || isNaN(n2)) {
    return 'Preencha usando somente números';
  }

  return true;
}

function verificarMaiorNumero(n1, n2) {
  if (n1 === n2) {
    return 'Ambos números são iguais';
  }

  return `O maior número é ${Math.max(n1, n2)}`;
}

module.exports = { validar, verificarMaiorNumero };