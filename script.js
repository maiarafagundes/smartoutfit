// Dados do guarda-roupa
let wardrobe = {
    calcas: [],
    camisetas: [],
    tenis: [],
    saias: []
};

// Carregar dados do localStorage
function loadWardrobe() {
    const saved = localStorage.getItem('smartOutfitWardrobe');
    if (saved) {
        wardrobe = JSON.parse(saved);
        updateAllLists();
    }
}

// Salvar dados no localStorage
function saveWardrobe() {
    localStorage.setItem('smartOutfitWardrobe', JSON.stringify(wardrobe));
}

// Alternar entre abas
function showTab(tabName) {
    // Remover classe active de todas as abas
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // Ativar aba selecionada
    event.target.classList.add('active');
    document.getElementById(tabName).classList.add('active');
}

// Adicionar item ao guarda-roupa
function addItem() {
    const category = document.getElementById('category').value;
    const name = document.getElementById('itemName').value.trim();
    const color = document.getElementById('itemColor').value;
    
    if (!name) {
        alert('Por favor, digite o nome da peça');
        return;
    }
    
    const item = {
        id: Date.now(),
        name: name,
        color: color
    };
    
    wardrobe[category].push(item);
    saveWardrobe();
    updateList(category);
    
    // Limpar formulário
    document.getElementById('itemName').value = '';
    document.getElementById('itemColor').value = '#000000';
}

// Remover item do guarda-roupa
function removeItem(category, itemId) {
    wardrobe[category] = wardrobe[category].filter(item => item.id !== itemId);
    saveWardrobe();
    updateList(category);
}

// Atualizar lista de uma categoria
function updateList(category) {
    const listElement = document.getElementById(`${category}-list`);
    listElement.innerHTML = '';
    
    if (wardrobe[category].length === 0) {
        listElement.innerHTML = '<div class="empty-state">Nenhuma peça cadastrada</div>';
        return;
    }
    
    wardrobe[category].forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'item';
        itemElement.innerHTML = `
            <div class="item-info">
                <div class="color-dot" style="background-color: ${item.color}"></div>
                <span>${item.name}</span>
            </div>
            <button class="delete-btn" onclick="removeItem('${category}', ${item.id})">×</button>
        `;
        listElement.appendChild(itemElement);
    });
}

// Atualizar todas as listas
function updateAllLists() {
    Object.keys(wardrobe).forEach(category => {
        updateList(category);
    });
}

// Gerar um look aleatório
function generateLook() {
    const lookType = document.querySelector('input[name="lookType"]:checked').value;
    const lookDisplay = document.getElementById('generated-look');
    
    // Verificar se há peças suficientes
    if (wardrobe.camisetas.length === 0 || wardrobe.tenis.length === 0) {
        lookDisplay.innerHTML = '<div class="empty-state">Você precisa ter pelo menos camisetas e tênis cadastrados</div>';
        return;
    }
    
    if (lookType === 'calca' && wardrobe.calcas.length === 0) {
        lookDisplay.innerHTML = '<div class="empty-state">Você precisa ter calças cadastradas para este tipo de look</div>';
        return;
    }
    
    if (lookType === 'saia' && wardrobe.saias.length === 0) {
        lookDisplay.innerHTML = '<div class="empty-state">Você precisa ter saias cadastradas para este tipo de look</div>';
        return;
    }
    
    // Gerar combinação
    const camiseta = getRandomItem(wardrobe.camisetas);
    const tenis = getRandomItem(wardrobe.tenis);
    let bottomPiece;
    
    if (lookType === 'calca') {
        bottomPiece = getRandomItem(wardrobe.calcas);
    } else {
        bottomPiece = getRandomItem(wardrobe.saias);
    }
    
    // Exibir look
    displayLook(lookDisplay, camiseta, bottomPiece, tenis);
}

// Gerar looks para a semana toda
function generateWeeklyLooks() {
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
    const usedCombinations = new Set();
    
    // Verificar se há peças suficientes
    if (wardrobe.camisetas.length === 0 || wardrobe.tenis.length === 0) {
        alert('Você precisa ter pelo menos camisetas e tênis cadastrados');
        return;
    }
    
    if (wardrobe.calcas.length === 0 && wardrobe.saias.length === 0) {
        alert('Você precisa ter calças ou saias cadastradas');
        return;
    }
    
    days.forEach(day => {
        const lookDisplay = document.getElementById(`${day}-look`);
        let attempts = 0;
        let combination;
        
        // Tentar gerar uma combinação única (máximo 10 tentativas)
        do {
            combination = generateUniqueLook(usedCombinations);
            attempts++;
        } while (usedCombinations.has(combination.key) && attempts < 10);
        
        if (combination) {
            usedCombinations.add(combination.key);
            displayLook(lookDisplay, combination.camiseta, combination.bottomPiece, combination.tenis);
        }
    });
}

// Gerar look único para evitar repetições
function generateUniqueLook(usedCombinations) {
    const camiseta = getRandomItem(wardrobe.camisetas);
    const tenis = getRandomItem(wardrobe.tenis);
    
    // Alternar entre calças e saias quando possível
    let bottomPiece;
    const hasCalcas = wardrobe.calcas.length > 0;
    const hasSaias = wardrobe.saias.length > 0;
    
    if (hasCalcas && hasSaias) {
        // Alternar aleatoriamente entre calças e saias
        bottomPiece = Math.random() > 0.5 ? 
            getRandomItem(wardrobe.calcas) : 
            getRandomItem(wardrobe.saias);
    } else if (hasCalcas) {
        bottomPiece = getRandomItem(wardrobe.calcas);
    } else {
        bottomPiece = getRandomItem(wardrobe.saias);
    }
    
    const key = `${camiseta.id}-${bottomPiece.id}-${tenis.id}`;
    
    return {
        key: key,
        camiseta: camiseta,
        bottomPiece: bottomPiece,
        tenis: tenis
    };
}

// Obter item aleatório de uma categoria
function getRandomItem(items) {
    return items[Math.floor(Math.random() * items.length)];
}

// Exibir look na interface
function displayLook(container, camiseta, bottomPiece, tenis) {
    container.innerHTML = `
        <div class="look-item">
            <div class="color-dot" style="background-color: ${camiseta.color}"></div>
            <span><strong>Camiseta:</strong> ${camiseta.name}</span>
        </div>
        <div class="look-item">
            <div class="color-dot" style="background-color: ${bottomPiece.color}"></div>
            <span><strong>${bottomPiece.name.includes('Saia') || wardrobe.saias.includes(bottomPiece) ? 'Saia' : 'Calça'}:</strong> ${bottomPiece.name}</span>
        </div>
        <div class="look-item">
            <div class="color-dot" style="background-color: ${tenis.color}"></div>
            <span><strong>Tênis:</strong> ${tenis.name}</span>
        </div>
    `;
}

// Adicionar event listener para Enter no campo de nome
document.addEventListener('DOMContentLoaded', function() {
    loadWardrobe();
    
    document.getElementById('itemName').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addItem();
        }
    });
});

// Dados de exemplo para demonstração
function loadSampleData() {
    if (Object.values(wardrobe).every(category => category.length === 0)) {
        wardrobe = {
            calcas: [
                { id: 1, name: 'Calça Social Preta', color: '#000000' },
                { id: 2, name: 'Calça Jeans Escura', color: '#1e3a8a' },
                { id: 3, name: 'Calça Social Cinza', color: '#6b7280' }
            ],
            camisetas: [
                { id: 4, name: 'Camisa Branca', color: '#ffffff' },
                { id: 5, name: 'Blusa Azul Marinho', color: '#1e40af' },
                { id: 6, name: 'Camisa Listrada', color: '#e5e7eb' }
            ],
            tenis: [
                { id: 7, name: 'Tênis Branco', color: '#ffffff' },
                { id: 8, name: 'Tênis Preto', color: '#000000' },
                { id: 9, name: 'Tênis Nude', color: '#d4a574' }
            ],
            saias: [
                { id: 10, name: 'Saia Lápis Preta', color: '#000000' },
                { id: 11, name: 'Saia Midi Azul', color: '#1e40af' }
            ]
        };
        saveWardrobe();
        updateAllLists();
    }
}

// Carregar dados de exemplo se não houver dados salvos
setTimeout(loadSampleData, 100);