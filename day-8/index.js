console.log("start");
setTimeout(() => console.log("First callback"),3000);
for(let i=0;i<50000;i++){
    console.log("i");
    
}
setTimeout(()=>console.log("Second callback"),1000)
    

