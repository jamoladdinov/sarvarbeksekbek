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


// let sonlar = [12, 5, 96, 130, 44, 48, 33, 90,]
// rson = sonlar.filter((a) => a%3==0 && a%4==0)
// console.log(sonlar.map((a) => a**2))
//   let person={
//     name:"John",
//     age:30,
//     city:"New York"
//   };
//   console.log(person);
//   for( let i in person){
//     console.log(`${i}: ${person[i]}     `)  }
// let meva=['olma','banan','anor','shaftoli']
// console.log(meva);
// for(let i in meva){
//     console.log(`${i}: ${meva[i]}     `)}
  
//   let car = {
//     brand: "Toyota",
//     model: "Camry",
//     year: 2020
//   };
//   console.log(car);
//   let keys=[]
//     for(let key in car){
//         keys.push(key)
//     }

//   console.log(keys)
    // let values=[]
    //     for(let key in car){
    //         values.push(car[key])
    //     }
    
    // console.log(values) 
    // let mashinalar={
    //     model:"Gentra",
    //     rang:"oq",
    //     narh:15000,
    // }
    // for( let x in meva){
    //     console.log(x) }
    // for( let x of meva){
    //     console.log(x) }


    // let a="javascript"
    // for( let x of a){
    //     console.log(x) }


    // let s=['a','b','c','d','e','f','g', 'h']
    // console.log(s)
    // let a=[]
    // for(let x in s){
    //     if(x % 3==0 && x!=0){
    //         a.push(s[x])
            
    //     }
            
            
    //      } 
    //      console.log(a)


    // let person={
    // ism:"John",fam:"Doe",yosh:25,manzil:"New York",boy:180,razmer:50, ish:"developer",millat:"american"

    // }
    // let keys=[]
    // for(let key in person){
    //     keys.push(key)
    // }
    // console.log(keys)   
    // let m=[]
    // for(let y in keys)
    //     if(y%2==0 && y!=0){
    //         m.push(person[keys[y]])
    // }
    // console.log(m)
//     let i = 0
// while(i<10){  
    
//     console.log(i)

//   i++
// }
// let i = 0
// while(i<10){
    // i++
    // if(i%2==0 ){
//    /     console.log(i)
    // }

// }
// function arif(n){
//     let summa=0;
//     let tt=[]
//     for(let i=1; i<=n; i++){
//          x=Number(promt(`${i} - raqam = `))

//         summa+=x
//         tt.push(x)
//     }
//     return ` ${tt} sonlarning o'rta arifmetiki ${summa/n} ga teng`
    
// }
// console.log(arif(Number(prompt(`n=`))))

// 16.12.25


// let  sum =0 ,i=1;
// do{
//     sum=sum+i;
//     i++
// }
// while(i<=10);
// console.log(sum+)
// let number;
// while(number!==1233){
//     number=parseInt(prompt('parolni kiriting'))
// }
// console.log('end')


// let son=12345;
// let teskari=0
// while(son>0){
//     let oxirgison= son%10
//     teskari=teskari*10 +oxirgison
//     son=Math.floor(son/10)
// }
  
// console.log(teskari)


// function salomber(){
//     console.log('salooom !!!!')
// }
// // salomber();
// // salomber();
// // salomber();
// // salomber();
// function SalomUser(ism, fam){
//     console.log(`salom ${ism}${fam} Saytimizga hush kelibsiz!!!`)
//     SalomUser('Aslbek,Jamoladdinov')
// }
// //  SalomUser('Aslbek','Jamoladdinov')
 
// function kvadrat(n){
//     return n*n
// }
// console.log(kvadrat(4)+kvadrat(5))


// function summa(n){
//     let box=0;
//     for(let i=1; i<=n; i++){
//         box=box+i
//     }
//         return console.log(`1dan ${n} gachin raqamlar yigindisi ${box}ga teng`)
       

// }
// summa(10)
// function summa(n){
//     let box=1;
//     for(let i=1; i<=n; i++){
//         box=box*i
//     }
//         return console.log(`1dan ${n} gachin raqamlar yigindisi ${box}ga teng`)
       

// }
// summa(10)
// function summa(n){
//     let box=0;
//     for(let i=1; i<=n; i++){
//         box=box=n
//     }
//     box=box/n
//         return console.log(`1dan ${n} gachin raqamlar yigindisi ${box}ga teng`)
       

// }
// summa(100)
// function summa(n){
//     let box=1;
//     for(let i=1; i<=n; i++){
//         box=box=i
//         y=Number(prompt(`${i - son=}`))
//     }
//         return console.log(`1dan ${n} gachin raqamlar yigindisi ${box}ga teng`)
       

// }
// summa(10)

// function arif(x){
//     let ns=[]
//     let box=0;
//     for(let i=i; i<=x; i++){
//         y=Number(prompt(`${i}-raqam =`))
//         box=box+y;
//         ns.push(y)
//     }
//     return console.log(`${ns} raqamlarning orta arifmetiki ${box/x}`)
// }
// let a=Number(prompt('a='))
// arif(a)