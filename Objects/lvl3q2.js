const users = [
  {
    _id: 'ab12ex',
    username: 'Alex',
    email: 'alex@alex.com',
    password: '123123',
    createdAt: '08/01/2020 9:00 AM',
    isLoggedIn: false,
  },
  {
    _id: 'fg12cy',
    username: 'Asab',
    email: 'asab@asab.com',
    password: '123456',
    createdAt: '08/01/2020 9:30 AM',
    isLoggedIn: true,
  },
  {
    _id: 'zwf8md',
    username: 'Brook',
    email: 'brook@brook.com',
    password: '123111',
    createdAt: '08/01/2020 9:45 AM',
    isLoggedIn: true,
  },
  {
    _id: 'eefamr',
    username: 'Martha',
    email: 'martha@martha.com',
    password: '123222',
    createdAt: '08/01/2020 9:50 AM',
    isLoggedIn: false,
  },
  {
    _id: 'ghderc',
    username: 'Thomas',
    email: 'thomas@thomas.com',
    password: '123333',
    createdAt: '08/01/2020 10:00 AM',
    isLoggedIn: false,
  },
]

const products = [
  {
    _id: 'eedfcf',
    name: 'mobile phone',
    description: 'Huawei Honor',
    price: 200,
    ratings: [
      { userId: 'fg12cy', rate: 5 },
      { userId: 'zwf8md', rate: 4.5 },
    ],
    likes: [],
  },
  {
    _id: 'aegfal',
    name: 'Laptop',
    description: 'MacPro: System Darwin',
    price: 2500,
    ratings: [],
    likes: ['fg12cy'],
  },
  {
    _id: 'hedfcg',
    name: 'TV',
    description: 'Smart TV:Procaster',
    price: 400,
    ratings: [{ userId: 'fg12cy', rate: 5 }],
    likes: ['fg12cy'],
  },
]
function signUp(userArr,newUser){
    if (userArr.some(u => u.username ===newUser.username)){
        return 'User already exists';
    }
    userArr.push(newUser);
    return userArr;
}

function singIn(userArr,username,password){
    const user = userArr.find(u => u.username === username && u.password === password);
    return user ? 'Signed in successfully' : 'Invalid username or password';
}

function rateProduct(productArr,productId,userId,rate){
    const product = productArr.find(p => p.id === productId);
    if (product) product.ratings.push({userId,rate});
}

function averageRating(productArr,productId){
  const product = productArr.find(p =>p.id === productId);
  if (product && product.ratings.length> 0){
    return product.ratings.reduce((sum,r)=> sum + r.rate,0)/product.ratings.length;
  }
  return 0;
}
function likeProduct(productArr,productId,userId){
  const product =productArr.find (p => p.id === productId);
  if (product){
    const likeIndex = product.likes.indexOf(userId);
    if (likeIndex === -1){
      product.likes.push (userId);
    } else {
      product.likes.splice(likeIndex,1);
    }
  }
}