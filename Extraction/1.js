const playScores = new Map();

playScores.set('Alex', 1500);
playScores.set('Jordan', 2000);
playScores.set('Taylor', 1800);

for (const player of playScores.keys()) {
    console.log(player);
}