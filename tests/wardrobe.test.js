// Importar o script principal
const {
  wardrobe,
  loadWardrobe,
  saveWardrobe,
  addItem,
  removeItem,
  updateList,
  updateAllLists
} = require('../script-testable.js');

// Tornar funções globais para os testes
global.wardrobe = wardrobe;
global.loadWardrobe = loadWardrobe;
global.saveWardrobe = saveWardrobe;
global.addItem = addItem;
global.removeItem = removeItem;
global.updateList = updateList;
global.updateAllLists = updateAllLists;

describe('Smart Outfit - Guarda-roupa', () => {
  beforeEach(() => {
    // Reset wardrobe
    global.wardrobe = {
      calcas: [],
      camisetas: [],
      tenis: [],
      saias: []
    };
  });

  test('deve adicionar item ao guarda-roupa', () => {
    document.getElementById('category').value = 'camisetas';
    document.getElementById('itemName').value = 'Camisa Branca';
    document.getElementById('itemColor').value = '#ffffff';

    addItem();

    expect(wardrobe.camisetas).toHaveLength(1);
    expect(wardrobe.camisetas[0].name).toBe('Camisa Branca');
    expect(wardrobe.camisetas[0].color).toBe('#ffffff');
  });

  test('não deve adicionar item sem nome', () => {
    document.getElementById('category').value = 'calcas';
    document.getElementById('itemName').value = '';

    addItem();

    expect(wardrobe.calcas).toHaveLength(0);
    expect(alert).toHaveBeenCalledWith('Por favor, digite o nome da peça');
  });

  test('deve remover item do guarda-roupa', () => {
    wardrobe.calcas = [{ id: 1, name: 'Calça Preta', color: '#000000' }];

    removeItem('calcas', 1);

    expect(wardrobe.calcas).toHaveLength(0);
  });

  test('deve salvar no localStorage', () => {
    wardrobe.tenis = [{ id: 1, name: 'Tênis Branco', color: '#ffffff' }];

    saveWardrobe();

    expect(localStorage.setItem).toHaveBeenCalledWith(
      'smartOutfitWardrobe',
      JSON.stringify(wardrobe)
    );
  });

  test('deve carregar do localStorage', () => {
    const mockData = {
      calcas: [{ id: 1, name: 'Calça Azul', color: '#0000ff' }],
      camisetas: [],
      tenis: [],
      saias: []
    };
    global.localStorage.getItem.mockReturnValue(JSON.stringify(mockData));

    loadWardrobe();

    expect(global.wardrobe.calcas).toHaveLength(1);
    expect(global.wardrobe.calcas[0].name).toBe('Calça Azul');
  });
});