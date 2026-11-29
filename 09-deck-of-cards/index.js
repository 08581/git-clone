const readline = require("readline-sync");

const cardNumber = Number(readline.question("Enter a card number: "));
const cardRankIndex = cardNumber % 13;
const suitIndex = Math.floor(cardNumber / 13);

let cardRank;

switch (cardRankIndex) {
    case 0:
        cardRank = "Ace";
        break;
    case 1:
        cardRank = "2";
        break;
    case 2:
        cardRank = "3";
        break;
    case 3:
        cardRank = "4";
        break;
    case 4:
        cardRank = "5";
        break;
    case 5:
        cardRank = "6";
        break;
    case 6:
        cardRank = "7";
        break;
    case 7:
        cardRank = "8";
        break;
    case 8:
        cardRank = "9";
        break;
    case 9:
        cardRank = "10";
        break;
    case 10:
        cardRank = "Jack";
        break;
    case 11:
        cardRank = "Queen";
        break;
    case 12:
        cardRank = "King";
        break;
}

let cardSuit;

switch (suitIndex) {
    case 0:
        cardSuit = "Spades";
        break;
    case 1:
        cardSuit = "Hearts";
        break;
    case 2:
        cardSuit = "Diamonds";
        break;
    case 3:
        cardSuit = "Clubs";
        break;
}

console.log(`Card number ${cardNumber}: ${cardRank} of ${cardSuit}`);