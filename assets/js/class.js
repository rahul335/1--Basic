var cl = console.log;

// b) Multiple selection methods
// cl(document.getElementsByClassName());
//it gives the html collection
//Multiple selection methods
//htmlcollection >> it is array like obj, not array
//htmlcollection >> it is a collection of document obj


// const info = document.getElementById('info');
// cl(info, typeof info);

const listgroup = document.getElementsByClassName('list-group-item');
cl(listgroup, typeof listgroup);

// cl(listgroup.length);

// for(let i = 0; i < listgroup.length; i++){
//     cl(listgroup[i]);
//     listgroup[i].style.backgroundColor = 'red';
//     listgroup[i].style.marginTop = '10px';
//     listgroup[i].style.color = '#fff';
// }


// listgroup.pop();

//now will convert it in the array by useing Array.from() or spread operator



// let newList = Array.from(listgroup);

let newList = [...listgroup]
cl(newList);

// newList.classList.add('active');

// newList.forEach(ele => ele.classList.add('active'));

// newList.forEach((ele) =>{
//     ele.classList.add('active01');
// })


// newList.forEach((ele) =>{
//     cl(ele);
//     ele.style.color = 'blue';
//     ele.style.fontSize = '40px';
// })


newList.forEach((ele, i) =>{
    if((i + 1) % 2 === 0){
        ele.classList.add('bg-primary');
    }else{
        ele.classList.add('bg-success');
    }
})






