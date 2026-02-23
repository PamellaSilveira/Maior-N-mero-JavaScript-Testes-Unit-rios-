const btn = document.querySelector('#btn');
const resultado = document.querySelector('#resultado');

btn.addEventListener('click', () => {
  const n1 = document.getElementById('n1').value;
  const n2 = document.getElementById('n2').value;

  const validacao = validar(n1, n2);

  if (validacao !== true) {
    resultado.textContent = validacao;
    return;
  }

  const mensagem = verificarMaiorNumero(Number(n1), Number(n2));
  resultado.textContent = mensagem;
});