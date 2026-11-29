const prices = [100, 200, 300];

let total = 0;
for (const key in prices) {
  total += prices[key];
}
console.log(total);
