const randomTime = () => {
  return Math.random() * (3000 - 1000) + 1000;
};

function loadImages() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Завантажено картинки");
    }, randomTime());
  });
}

function loadProducts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Завантажено продукти");
    }, randomTime());
  });
}

function loadUsers() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Завантажено користувачів");
    }, randomTime());
  });
}

//1
console.log("Послідовне завантаження");

loadImages()
  .then(response => {
    console.log(response); 
    return loadProducts(); 
  })
  .then(response => {
    console.log(response); 
    return loadUsers();   
  })
  .then(response => {
    console.log(response);
    console.log("Всі завдання ланцюгом виконано!");
  });

//2
const runAsync = async () => {
  console.log("Oдночасне завантаження");

    const results = await Promise.all([
      loadImages(),
      loadProducts(),
      loadUsers()
    ]);

    console.log(results);
    console.log("Всі завдання одночасно виконано!");
                  
};

runAsync();