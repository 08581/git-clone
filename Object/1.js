  
    const spending = {
        "food-1": 20000,
        "food-2": 30000,
        "food-3": 40000
    };


for (let i = 1; i <= 3; i++) {
    const value = spending[`food-${i}`];
    console.log(value);
}