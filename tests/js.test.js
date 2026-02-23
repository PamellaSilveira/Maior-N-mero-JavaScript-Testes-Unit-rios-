const { validar, verificarMaiorNumero } = require('../src/logica');

describe('Validação dos valores', () => {
  test('campos vazios', () => {
    expect(validar('', '')).toBe('Preencha os campos corretamente');
  });

  test('primeiro campo vazio', () => {
    expect(validar('', '5')).toBe('Preencha o primeiro campo corretamente');
  });

  test('segundo campo vazio', () => {
    expect(validar('5', '')).toBe('Preencha o segundo campo corretamente');
  });

  test('usar somente números', () => {
    expect(validar('a', 2)).toBe('Preencha usando somente números');
  });

  test('valores válidos', () => {
    expect(validar(5, 10)).toBe(true);
  });
});

describe('Maior número', () => {
  test('números iguais', () => {
    expect(verificarMaiorNumero(5, 5)).toBe('Ambos números são iguais');
  });

  test('retornar o maior número', () => {
    expect(verificarMaiorNumero(10, 3)).toBe('O maior número é 10');
  });
});