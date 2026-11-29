console.log('1. Program started')

setInterval(() => {
    console.log(formatTime(Date.now()));
}, 1000);

function formatTime(ms) {
    const date = new Date(ms)

    let formattedTime = '';
    formattedTime += String(date.getHours()).padStart(2, '0');
    formattedTime += ':';
    formattedTime += String(date.getMinutes()).padStart(2, '0');
    formattedTime += ':';
    formattedTime += String(date.getSeconds()).padStart(2, '0');

    return formattedTime;
}

console.log('3. Program ended')