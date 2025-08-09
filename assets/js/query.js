let cl = console.log;
// a) Single selection method
// 2) cl(document.querySelector())
// it return document object


// let skillSet01 = document.querySelector('.list-group'); //class
// let skillSet01 = document.querySelector('#skillSet01'); //id
let skillSet01 = document.querySelector('ul'); //tag

cl(skillSet01, typeof skillSet01);

// skillSet01.style.border = '2px solid red';


// const jsInfo = document.querySelector('.jsInfo');
// cl(jsInfo, typeof jsInfo);



// const typeLI = document.querySelector('.list-group-item');
// cl(typeLI); // it gives first occurrance 


const typeLI = document.querySelector('.list-group-item:nth-child(4)');
cl(typeLI);

typeLI.style.backgroundColor = 'red';
typeLI.style.color = '#fff';


const express = document.querySelector('.skillSet02 li:nth-child(2)');
cl(express, typeof express);
express.classList.add('bg-success');






// const jsInfo = [...document.getElementsByClassName('jsInfo')];
// cl(jsInfo, typeof jsInfo);

// jsInfo.forEach((ele) =>{
//     ele.style.color = 'red';
// })
















