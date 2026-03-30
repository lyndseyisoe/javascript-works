function calculateFinalPrice(price, discount) {
    let discountAmount = (price * discount) / 100;
    return price - discountAmount;
}

let productprice = 500;
let discountpercentage = 15;

let finalprice = calculateFinalPrice(productprice, discountpercentage);

console.log("Original price:", productprice);
console.log("Discount:", discountpercentage + "%");
console.log("Final Price:", finalprice);