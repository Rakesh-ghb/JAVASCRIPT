debugger;
let promise=new Promise((resolve, reject) => {
 
  setTimeout(() => 
     resolve(10 + 10), 1000);
})
  .then(sumResult =>
  
    new Promise(resolve => setTimeout(() =>
       resolve(sumResult - 5), 3000))
  )
  .then(subResult =>
  
    new Promise(resolve =>
       resolve(subResult * 5))
  )
  .then(mulResult =>
  
    new Promise(resolve =>
       resolve(mulResult / 2))
  )
  .then(finalValue => {
    console.log(finalValue);  
  })

