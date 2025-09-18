// Importar o script principal
const {
  showTab,
  displayLook,
  updateList
} = require('../script-testable.js');

// Tornar funções globais para os testes
global.showTab = showTab;
global.displayLook = displayLook;
global.updateList = updateList;

describe('Smart Outfit - Interface', () => {
  beforeEach(() => {
    // Adicionar elementos de aba ao DOM
    document.body.innerHTML += `
      <button class="tab-btn active" data-tab="wardrobe">Guarda-roupa</button>
      <button class="tab-btn" data-tab="generator">Gerador</button>
      <button class="tab-btn" data-tab="weekly">Semanal</button>
    `;
  });

  test('deve alternar entre abas', () => {
    // Simular clique na aba generator
    const event = { target: document.querySelector('[data-tab="generator"]') };
    
    // Mock da função showTab
    global.event = event;
    showTab('generator');

    const generatorTab = document.getElementById('generator');
    const wardrobeTab = document.getElementById('wardrobe');
    
    expect(generatorTab.classList.contains('active')).toBe(true);
    expect(wardrobeTab.classList.contains('active')).toBe(false);
  });

  test('displayLook deve renderizar look corretamente', () => {
    const container = document.createElement('div');
    const camiseta = { id: 1, name: 'Camisa Branca', color: '#ffffff' };
    const calca = { id: 2, name: 'Calça Preta', color: '#000000' };
    const tenis = { id: 3, name: 'Tênis Branco', color: '#ffffff' };

    displayLook(container, camiseta, calca, tenis);

    expect(container.innerHTML).toContain('Camisa Branca');
    expect(container.innerHTML).toContain('Calça Preta');
    expect(container.innerHTML).toContain('Tênis Branco');
    expect(container.innerHTML).toContain('#ffffff');
    expect(container.innerHTML).toContain('#000000');
  });

  test('updateList deve atualizar lista de itens', () => {
    global.wardrobe = {
      calcas: [
        { id: 1, name: 'Calça Preta', color: '#000000' },
        { id: 2, name: 'Calça Azul', color: '#0000ff' }
      ],
      camisetas: [],
      tenis: [],
      saias: []
    };

    updateList('calcas');

    const calcasList = document.getElementById('calcas-list');
    expect(calcasList.innerHTML).toContain('Calça Preta');
    expect(calcasList.innerHTML).toContain('Calça Azul');
    expect(calcasList.querySelectorAll('.item')).toHaveLength(2);
  });

  test('updateList deve mostrar estado vazio', () => {
    global.wardrobe = {
      calcas: [],
      camisetas: [],
      tenis: [],
      saias: []
    };

    updateList('camisetas');

    const camisetasList = document.getElementById('camisetas-list');
    expect(camisetasList.innerHTML).toContain('Nenhuma peça cadastrada');
  });
});