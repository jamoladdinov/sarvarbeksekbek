// // let harf = ['A', 'B', 'D','e','b']
// // console.log(harf)
// // console.log(harf.sort())
// let qator1=['Sarvar', 'SHodiyor','Hayotxon','Bonu']
// let qator2=['Bexruz', 'Erkinov','Nozima','Nurbek']
// let qator3=['Bahora', 'Sardorbek','Aslbek','Nodirbek']
// let umumiy1=qator1.concat(qator2)
// let sinf1=umumiy1.concat(qator3)
// console.log(sinf1.sort())
// let son=[1,2,3,4,2,3,4,3,2,3]
// console.log(son.sort())
// console.log(son.sort((a,b) => a-b))
// let natija=[
//     {ism: 'Bahora', baho:65, mkt: 15},
//     {ism: 'Sardorbek', baho:75, mkt: 24},
//     {ism: 'Nodirbek', baho:79, mkt: 1}

// // ]
// console.log(natija)
// console.log(natija.sort((a,b) => b.mkt-a.mkt))
// let nsinf=['sarvar','nodirbek','bahora','bonu'];
// console.log(nsinf);
// console.log(nsinf.sort());
// console.log(nsinf.sort((a,b) => a.localeCompare(b)));
// console.log(nsinf.sort(() => 0.5 - Math.random()));


// let rson=[88,99,33,44,44]
// console.log(rson.sort().reverse())


// let ismlar=['olim', 'iskandar','ali','Muhammad','bobur']
// console.log(ismlar);
// console.log(ismlar.sort((a,b) => b.length-a.length))


// let sanalar=[
//     new Date ("2023-05-15"),
//     new Date ("2021-10-07"),
//     new Date ("2022-12-25"),
//     new Date ("2025-01-01")
// ];
// sanalar.sort((a, b) => b - a);
// console.log(sanalar)
// console.log(sanalar.sort((a,b) => a-b));


// let sonlar=[12,5,8,130,44,27,33,90]
// let juft = sonlar.filter(num => num % 2 === 0).sort((a, b) => b - a).reverse().reverse().filter(num => num % 4 === 0);
// console.log(juft);


// let ishchilar=[
//     {ism:"Ali",maosh:500},
//     {ism:"Vali",maosh:700},
//     {ism:"Salim",maosh:900},
//     {ism:"Zokir",maosh:1200},    

// ];

// let fson=[1,2,3,4,5];
// console.log(fson)
// fson.forEach((a, b) => {
//     console.log(` ${b+1}) ${a**3}`)
// })
// console.log(fson.map( a=> a**3))
// let odamlar=[
//     {ism:"Ali",familiya:"Karimov"},
//     {ism:"Vali",familiya:"tashmatov"},
//     {ism:"Salim",familiya:"kashmatov"},
//     {ism:"Botir",familiya:"pashmatov"},
// ];
// let odamlar = [
//     {ism:"Ali", familiya:"Karimov"},
//     {ism:"Vali", familiya:"tashmatov"},
//     {ism:"Salim", familiya:"kashmatov"},
//     {ism:"Botir", familiya:"pashmatov"},
// ];

//  console.log(odamlar.map(odam => odam.ism + " " + odam.familiya));
// let odamlar=[
//     {ism:"ali",yosh:32},
//     {ism:"Vali",yosh:25},
//     {ism:"Salim",yosh:45},
// //     {ism:"Botir",yosh:19},
// // ];
// let odamlar = [
//     {ism:"ali", yosh:32},
//     {ism:"Vali", yosh:25},
//     {ism:"Salim", yosh:45},
//     {ism:"Botir", yosh:19},
// ];

// let odamlar2= odamlar.sort((a,b)=> b.yosh-a.yosh);


let sonlar = [12, 5, 96, 130, 44, 48, 33, 90,]
rson = sonlar.filter((a) => a%3==0 && a%4==0)
console.log(sonlar.map((a) => a**2))



