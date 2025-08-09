var cl = console.log;

// b) Multiple selection methods
// 2) cl(document.getElementsByTagName())

//1) it gives html collection
//2) Multiple selection methods
//3) html collection >> it is array like a object, not array
//4) htmlCollection >> it is a collection of document object


// const info = document.getElementById('info');
// cl(info, typeof info);

// let info01 = info.innerText;
// cl(info01);



// const list = [...document.getElementsByTagName('li')];

const list = Array.from(document.getElementsByTagName('li'));
cl(list, typeof list);

list.forEach((ele) =>{
    var result = ele.innerText;
    cl(result);
    ele.innerText = `welcome in the beautiful world of ${result}`;
})
















// let arrayList = Array.from(list);
// let arrayList = [...list];
// cl(arrayList);

























