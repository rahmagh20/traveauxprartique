/*let Fruit =["pomme","banane","orange"];
Fruit.push("kiwi")
 Fruit.pop();
 Fruit.unshift("fraise")
 Fruit.shift()
console.log(Fruit);*/
//let nombres =[1,2,3,4,5];
/*let doubles =nombres.map((element,index) => {return[element*2,index]});
console.log(doubles);
let paires = nombres.filter(x =>x >=3);
console.log(paires);*/
//nombres.forEach((val,index)=>{console.log("Index",index,"=>",val);})//
/*let somme =nombres.reduce((acc,x) => acc + x,0)
console.log(somme);*/
let notes =[8,12,15,9,7,18];
//let  plus =notes.map(notes=> notes +2);
//console.log(plus);
/*let garder =notes.filter(notes=>notes>=10);
console.log(garder);*/
let moyenne =notes.reduce((acc,x)=>acc+x)/notes.length
console.log(moyenne);

