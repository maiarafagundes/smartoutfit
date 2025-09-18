// Versão testável do script principal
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
        if (typeof updateAllLists === 'function') {
            updateAllLists();
        }
    }
}

// Salvar dados no localStorage
function saveWardrobe() {
    localStorage.setItem('smartOutfitWardrobe', JSON.stringify(wardrobe));
}

// Alternar entre abas
function showTab(tabName) {
    if (typeof event !== 'undefined' && event.target) {
        // Remover classe active de todas as abas
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        
        // Ativar aba selecionada
        event.target.classList.add('active');
    }
    
    const tabElement = document.getElementById(tabName);
    if (tabElement) {
        tabElement.classList.add('active');
    }
}

// Adicionar item ao guarda-roupa
function addItem() {
    const categoryElement = document.getElementById('category');
    const nameElement = document.getElementById('itemName');
    const colorElement = document.getElementById('itemColor');
    
    if (!categoryElement || !nameElement || !colorElement) {
        return;
    }
    
    const category = categoryElement.value;
    const name = nameElement.value.trim();
    const color = colorElement.value;
    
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
    
    if (typeof updateList === 'function') {
        updateList(category);
    }
    
    // Limpar formulário
    nameElement.value = '';
    colorElement.value = '#000000';
}

// Remover item do guarda-roupa
function removeItem(category, itemId) {
    wardrobe[category] = wardrobe[category].filter(item => item.id !== itemId);
    saveWardrobe();
    if (typeof updateList === 'function') {
        updateList(category);
    }
}

// Atualizar lista de uma categoria
function updateList(category) {
    const listElement = document.getElementById(`${category}-list`);
    if (!listElement) return;
    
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
    const lookTypeElement = document.querySelector('input[name="lookType"]:checked');
    const lookDisplay = document.getElementById('generated-look');
    
    if (!lookTypeElement || !lookDisplay) return;
    
    const lookType = lookTypeElement.value;
    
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
        if (!lookDisplay) return;
        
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

// Exportar funções para testes (Node.js)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        wardrobe,
        loadWardrobe,
        saveWardrobe,
        showTab,
        addItem,
        removeItem,
        updateList,
        updateAllLists,
        generateLook,
        generateWeeklyLooks,
        generateUniqueLook,
        getRandomItem,
        displayLook
    };
}