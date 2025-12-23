const shoppingCart = ['Milk', 'Coffee', 'Tea', 'Honey'];

if (shoppingCart.includes('Meat')) {
    console.log('Meat is already in the shopping cart');}
    else {
    shoppingCart.unshift('Meat');
    }
console.log('after adding meat:',shoppingCart);

