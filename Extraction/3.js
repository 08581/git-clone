const options = {
    size:{
        width: 5,
        height: 10
    },
    items: ['Pizza', 'Bread'],
    extra: true
};

const {
    size: { width, height
},
items: [item1, item2],
title = 'Menu'
} = options;

console.log(title); console.log(width); console.log(height); console.log(item1); console.log(item2);
