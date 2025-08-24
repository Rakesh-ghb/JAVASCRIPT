fetch("https://fakestoreapi.com/products")
.then(response=>{
    return response.json()
})
.then(data =>{
    // if(data.ok){
    for(let i=0;i<data.length;i++){
        console.log(data[i].id
);
        
    }
// }
// }else{
//     console.log("not json");
    
// }
    
})


// fetch("https://dummyjson.com/quotes")
// .then(response=>{
//     return response.json()
// })
// .then(data=>{
//     // console.log(v.quotes);
//  for(let i=0;i<data.length;i++){
//         console.log(data[i]);
        
//  }
// })