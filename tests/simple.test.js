// Testes simplificados e funcionais
const {
  getRandomItem,
  displayLook
} = require('../script-testable.js');

describe('Smart Outfit - Testes Básicos', () => {
  test('getRandomItem deve retornar item de array', () => {
    const items = [
      { id: 1, name: 'Item 1', color: '#000' },
      { id: 2, name: 'Item 2', color: '#fff' }
    ];
    
    const result = getRandomItem(items);
    expect(items).toContain(result);
  });

  test('displayLook deve renderizar HTML', () => {
    const container = { innerHTML: '' };
    const camiseta = { name: 'Camisa', color: '#fff' };
    const calca = { name: 'Calça', color: '#000' };
    const tenis = { name: 'Tênis', color: '#ccc' };
    
    displayLook(container, camiseta, calca, tenis);
    
    expect(container.innerHTML).toContain('Camisa');
    expect(container.innerHTML).toContain('Calça');
    expect(container.innerHTML).toContain('Tênis');
  });

  test('wardrobe deve ter estrutura correta', () => {
    const { wardrobe } = require('../script-testable.js');
    
    expect(wardrobe).toHaveProperty('calcas');
    expect(wardrobe).toHaveProperty('camisetas');
    expect(wardrobe).toHaveProperty('tenis');
    expect(wardrobe).toHaveProperty('saias');
    expect(Array.isArray(wardrobe.calcas)).toBe(true);
  });

  test('localStorage mock deve existir', () => {
    expect(localStorage).toBeDefined();
    expect(typeof localStorage.setItem).toBe('function');
    expect(typeof localStorage.getItem).toBe('function');
  });
});