const suits = ['♠', '♥', '♦', '♣'];
const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

let deck = [];
let playerHand = [];
let dealerHand = [];
let playerScore = 0;
let dealerScore = 0;

const playerHandDiv = document.getElementById('player-hand').querySelector('.cards');
const dealerHandDiv = document.getElementById('dealer-hand').querySelector('.cards');
const playerScoreSpan = document.getElementById('player-score');
const dealerScoreSpan = document.getElementById('dealer-score');
const dealButton = document.getElementById('deal-button');
const hitButton = document.getElementById('hit-button');
const standButton = document.getElementById('stand-button');
const messageDiv = document.getElementById('message');

function createDeck() {
    deck = [];
    for (let suit of suits) {
        for (let rank of ranks) {
            deck.push({ suit, rank });
        }
    }
    shuffleDeck();
}

function shuffleDeck() {
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
}

function getCardValue(card) {
    if (['J', 'Q', 'K'].includes(card.rank)) {
        return 10;
    } else if (card.rank === 'A') {
        return 11;
    } else {
        return parseInt(card.rank);
    }
}

function calculateScore(hand) {
    let score = 0;
    let numAces = 0;
    for (let card of hand) {
        score += getCardValue(card);
        if (card.rank === 'A') {
            numAces++;
        }
    }
    while (score > 21 && numAces > 0) {
        score -= 10;
        numAces--;
    }
    return score;
}

function displayHand(hand, handDiv, scoreSpan, hideOne = false) {
    handDiv.innerHTML = '';
    let displayScore = 0;
    for (let i = 0; i < hand.length; i++) {
        const card = hand[i];
        const cardDiv = document.createElement('div');
        cardDiv.classList.add('card');
        if (hideOne && i === 0) {
            cardDiv.textContent = '🎴'; // Hidden card symbol
            displayScore = calculateScore(hand.slice(1)); // Calculate score without hidden card
        } else {
            cardDiv.textContent = `${card.rank}${card.suit}`;
            displayScore = calculateScore(hand);
        }
        handDiv.appendChild(cardDiv);
    }
    scoreSpan.textContent = displayScore;
}

function dealInitialCards() {
    playerHand = [deck.pop(), deck.pop()];
    dealerHand = [deck.pop(), deck.pop()];

    playerScore = calculateScore(playerHand);
    dealerScore = calculateScore(dealerHand);

    displayHand(playerHand, playerHandDiv, playerScoreSpan);
    displayHand(dealerHand, dealerHandDiv, dealerScoreSpan, true); // Hide dealer's first card

    dealButton.disabled = true;
    hitButton.disabled = false;
    standButton.disabled = false;
    messageDiv.textContent = '';

    if (playerScore === 21) {
        endGame(true);
    }
}

function hit() {
    playerHand.push(deck.pop());
    playerScore = calculateScore(playerHand);
    displayHand(playerHand, playerHandDiv, playerScoreSpan);

    if (playerScore > 21) {
        endGame(false);
    }
}

function stand() {
    hitButton.disabled = true;
    standButton.disabled = true;

    displayHand(dealerHand, dealerHandDiv, dealerScoreSpan); // Reveal dealer's first card

    while (dealerScore < 17) {
        dealerHand.push(deck.pop());
        dealerScore = calculateScore(dealerHand);
        displayHand(dealerHand, dealerHandDiv, dealerScoreSpan);
    }

    determineWinner();
}

function determineWinner() {
    if (playerScore > 21) {
        messageDiv.textContent = '你爆牌了！庄家赢。';
    } else if (dealerScore > 21) {
        messageDiv.textContent = '庄家爆牌了！你赢。';
    } else if (playerScore > dealerScore) {
        messageDiv.textContent = '你赢了！';
    } else if (dealerScore > playerScore) {
        messageDiv.textContent = '庄家赢。';
    } else {
        messageDiv.textContent = '平局。';
    }
    dealButton.disabled = false;
}

function endGame(playerBlackjack) {
    hitButton.disabled = true;
    standButton.disabled = true;
    displayHand(dealerHand, dealerHandDiv, dealerScoreSpan); // Reveal dealer's first card

    if (playerBlackjack) {
        messageDiv.textContent = '21点！你赢了！';
    } else if (playerScore > 21) {
        messageDiv.textContent = '你爆牌了！庄家赢。';
    } else if (dealerScore > 21) {
        messageDiv.textContent = '庄家爆牌了！你赢。';
    } else if (playerScore > dealerScore) {
        messageDiv.textContent = '你赢了！';
    } else if (dealerScore > playerScore) {
        messageDiv.textContent = '庄家赢。';
    } else {
        messageDiv.textContent = '平局。';
    }
    dealButton.disabled = false;
}

dealButton.addEventListener('click', () => {
    createDeck();
    dealInitialCards();
});
hitButton.addEventListener('click', hit);
standButton.addEventListener('click', stand);

// Initial setup
createDeck();


