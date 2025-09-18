// Importar o script principal
const {
  generateLook,
  getRandomItem
} = require('../script-testable.js');

// Tornar funções globais para os testes
global.generateLook = generateLook;
global.getRandomItem = getRandomItem;

describe('Smart Outfit - Gerador de Looks', () => {
  beforeEach(() => {
    global.wardrobe = {
      calcas: [
        { id: 1, name: 'Calça Preta', color: '#000000' },
        { id: 2, name: 'Calça Azul', color: '#0000ff' }
      ],
      camisetas: [
        { id: 3, name: 'Camisa Branca', color: '#ffffff' },
        { id: 4, name: 'Blusa Rosa', color: '#ff69b4' }
      ],
      tenis: [
        { id: 5, name: 'Tênis Branco', color: '#ffffff' },
        { id: 6, name: 'Tênis Preto', color: '#000000' }
      ],
      saias: [
        { id: 7, name: 'Saia Preta', color: '#000000' }
      ]
    };
  });

  test('deve gerar look com calça', () => {
    document.querySelector('input[name="lookType"][value="calca"]').checked = true;

    generateLook();

    const lookDisplay = document.getElementById('generated-look');
    expect(lookDisplay.innerHTML).toContain('Calça:');
    expect(lookDisplay.innerHTML).toContain('Camiseta:');
    expect(lookDisplay.innerHTML).toContain('Tênis:');
  });

  test('deve gerar look com saia', () => {
    document.querySelector('input[name="lookType"][value="saia"]').checked = true;

    generateLook();

    const lookDisplay = document.getElementById('generated-look');
    expect(lookDisplay.innerHTML).toContain('Saia:');
    expect(lookDisplay.innerHTML).toContain('Camiseta:');
    expect(lookDisplay.innerHTML).toContain('Tênis:');
  });

  test('deve mostrar erro se não houver camisetas', () => {
    wardrobe.camisetas = [];

    generateLook();

    const lookDisplay = document.getElementById('generated-look');
    expect(lookDisplay.innerHTML).toContain('Você precisa ter pelo menos camisetas e tênis cadastrados');
  });

  test('deve mostrar erro se não houver calças para look com calça', () => {
    wardrobe.calcas = [];
    document.querySelector('input[name="lookType"][value="calca"]').checked = true;

    generateLook();

    const lookDisplay = document.getElementById('generated-look');
    expect(lookDisplay.innerHTML).toContain('Você precisa ter calças cadastradas para este tipo de look');
  });

  test('getRandomItem deve retornar item aleatório', () => {
    const items = [
      { id: 1, name: 'Item 1' },
      { id: 2, name: 'Item 2' },
      { id: 3, name: 'Item 3' }
    ];

    const randomItem = getRandomItem(items);

    expect(items).toContain(randomItem);
  });
});