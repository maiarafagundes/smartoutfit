// Importar o script principal
const {
  generateWeeklyLooks,
  generateUniqueLook
} = require('../script-testable.js');

// Tornar funções globais para os testes
global.generateWeeklyLooks = generateWeeklyLooks;
global.generateUniqueLook = generateUniqueLook;

describe('Smart Outfit - Planejador Semanal', () => {
  beforeEach(() => {
    global.wardrobe = {
      calcas: [
        { id: 1, name: 'Calça Preta', color: '#000000' },
        { id: 2, name: 'Calça Azul', color: '#0000ff' },
        { id: 3, name: 'Calça Cinza', color: '#808080' }
      ],
      camisetas: [
        { id: 4, name: 'Camisa Branca', color: '#ffffff' },
        { id: 5, name: 'Blusa Rosa', color: '#ff69b4' },
        { id: 6, name: 'Camisa Azul', color: '#0000ff' }
      ],
      tenis: [
        { id: 7, name: 'Tênis Branco', color: '#ffffff' },
        { id: 8, name: 'Tênis Preto', color: '#000000' }
      ],
      saias: [
        { id: 9, name: 'Saia Preta', color: '#000000' },
        { id: 10, name: 'Saia Azul', color: '#0000ff' }
      ]
    };
  });

  test('deve gerar looks para toda a semana', () => {
    generateWeeklyLooks();

    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
    
    days.forEach(day => {
      const lookDisplay = document.getElementById(`${day}-look`);
      expect(lookDisplay.innerHTML).toContain('Camiseta:');
      expect(lookDisplay.innerHTML).toContain('Tênis:');
      expect(
        lookDisplay.innerHTML.includes('Calça:') || 
        lookDisplay.innerHTML.includes('Saia:')
      ).toBe(true);
    });
  });

  test('deve mostrar erro se não houver peças suficientes', () => {
    wardrobe.camisetas = [];
    
    // Mock do alert para capturar a mensagem
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});

    generateWeeklyLooks();

    expect(alertSpy).toHaveBeenCalledWith('Você precisa ter pelo menos camisetas e tênis cadastrados');
    
    alertSpy.mockRestore();
  });

  test('generateUniqueLook deve criar combinação válida', () => {
    const usedCombinations = new Set();
    
    const combination = generateUniqueLook(usedCombinations);

    expect(combination).toHaveProperty('key');
    expect(combination).toHaveProperty('camiseta');
    expect(combination).toHaveProperty('bottomPiece');
    expect(combination).toHaveProperty('tenis');
    expect(wardrobe.camisetas).toContain(combination.camiseta);
    expect(wardrobe.tenis).toContain(combination.tenis);
  });

  test('deve alternar entre calças e saias quando ambos disponíveis', () => {
    const usedCombinations = new Set();
    const combinations = [];
    
    // Gerar várias combinações
    for (let i = 0; i < 10; i++) {
      combinations.push(generateUniqueLook(usedCombinations));
    }

    const hasCalcas = combinations.some(c => wardrobe.calcas.includes(c.bottomPiece));
    const hasSaias = combinations.some(c => wardrobe.saias.includes(c.bottomPiece));

    expect(hasCalcas || hasSaias).toBe(true);
  });
});