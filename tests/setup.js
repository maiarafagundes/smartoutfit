// Setup para testes Jest
// Mock do localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.localStorage = localStorageMock;

// Mock do alert
global.alert = jest.fn();

// Setup do DOM básico
document.body.innerHTML = `
  <div class="container">
    <div id="wardrobe" class="tab-content active">
      <select id="category">
        <option value="calcas">Calças</option>
        <option value="camisetas">Camisetas</option>
        <option value="tenis">Tênis</option>
        <option value="saias">Saias</option>
      </select>
      <input type="text" id="itemName" placeholder="Nome da peça">
      <input type="color" id="itemColor" value="#000000">
      <div id="calcas-list" class="items-list"></div>
      <div id="camisetas-list" class="items-list"></div>
      <div id="tenis-list" class="items-list"></div>
      <div id="saias-list" class="items-list"></div>
    </div>
    <div id="generator" class="tab-content">
      <input type="radio" name="lookType" value="calca" checked>
      <input type="radio" name="lookType" value="saia">
      <div id="generated-look" class="look-display"></div>
    </div>
    <div id="weekly" class="tab-content">
      <div id="monday-look" class="look-display"></div>
      <div id="tuesday-look" class="look-display"></div>
      <div id="wednesday-look" class="look-display"></div>
      <div id="thursday-look" class="look-display"></div>
      <div id="friday-look" class="look-display"></div>
    </div>
  </div>
`;

// Limpar mocks antes de cada teste
beforeEach(() => {
  jest.clearAllMocks();
  localStorageMock.getItem.mockReturnValue(null);
  global.wardrobe = {
    calcas: [],
    camisetas: [],
    tenis: [],
    saias: []
  };
});