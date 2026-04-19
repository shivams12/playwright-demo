let products = [
    {name: "Laptop", price: 50000},
    {name: "Mouse", price: 500},
    {name: "Keyboard", price: 1500},
    {name: "Monitor", price: 10000},
];



products.forEach(product => {
    console.log(product.name, product.price);
});

let expensive = products.filter(product => product.price > 5000);
console.log("Expensive Products:", expensive);

let total = 0;
for(let product of products){
    total += product.price;
}
console.log("Total Price:", total);