
// Definindo a imagem do quebra-cabeça
// Nota: Use uma imagem de 600x600 pixels
const imageUrl = 'design-sem-nome.png';

// Elementos do DOM
const puzzleBoard = document.getElementById('puzzle-board');
const piecesContainer = document.getElementById('pieces-container');
const resetButton = document.getElementById('reset-button');

// Variáveis para controlar o jogo
const totalPieces = 16;
const boardSize = 4;
const tileSize = 150; // O novo tamanho de cada peça

let draggedPiece = null;

// Função para inicializar o tabuleiro com slots vazios e criar as peças
function initializeGame() {
    puzzleBoard.innerHTML = '';
    piecesContainer.innerHTML = '';

    // Cria os slots vazios no tabuleiro (16 no total)
    for (let i = 0; i < totalPieces; i++) {
        const slot = document.createElement('div');
        slot.classList.add('slot');
        slot.dataset.position = i;
        slot.addEventListener('dragover', allowDrop);
        slot.addEventListener('drop', drop);
        puzzleBoard.appendChild(slot);
    }

    // Cria as 16 peças
    const pieces = [];
    for (let i = 0; i < totalPieces; i++) {
        const tile = document.createElement('div');
        tile.classList.add('tile');
        tile.dataset.position = i;
        tile.draggable = true;

        // Calcula a posição da imagem de fundo para cada pedaço
        const x = -(i % boardSize) * tileSize;
        const y = -Math.floor(i / boardSize) * tileSize;
        tile.style.backgroundImage = `url(${imageUrl})`;
        tile.style.backgroundPosition = `${x}px ${y}px`;
        
        tile.addEventListener('dragstart', dragStart);
        tile.addEventListener('dragend', dragEnd);
        pieces.push(tile);
    }

    // Embaralha as peças
    pieces.sort(() => Math.random() - 0.5);

    // Adiciona as peças embaralhadas ao contêiner de peças
    pieces.forEach(piece => piecesContainer.appendChild(piece));
}

// Evento quando o arrasto começa
function dragStart(event) {
    draggedPiece = event.target;
    setTimeout(() => event.target.style.opacity = '0.5', 0);
}

// Evento quando o arrasto termina
function dragEnd(event) {
    event.target.style.opacity = '1';
}

// Permite soltar a peça em um slot
function allowDrop(event) {
    event.preventDefault();
}

// Evento quando a peça é solta
function drop(event) {
    event.preventDefault();
    const targetSlot = event.target;

    // Apenas solta se o alvo for um slot e não tiver outra peça
    if (targetSlot.classList.contains('slot') && !targetSlot.children.length) {
        targetSlot.appendChild(draggedPiece);
        checkWin();
    }
}

// Função para verificar se o jogo foi vencido
function checkWin() {
    const slots = document.querySelectorAll('#puzzle-board .slot');
    let solved = true;
    
    // Itera por cada slot para verificar a posição da peça
    slots.forEach((slot, index) => {
        const piece = slot.querySelector('.tile');
        if (piece && parseInt(piece.dataset.position) !== index) {
            solved = false;
        }
    });

    if (solved) {
    }
}

// Eventos
resetButton.addEventListener('click', initializeGame);

// Inicializa o jogo ao carregar a página
initializeGame();