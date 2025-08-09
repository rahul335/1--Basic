var cl = console.log;

// we have 5 html element selection methods

// a) Single selection method

// 1) document.getElementById('id')
// 2) cl(document.querySelector())
// it return document object

// b) Multiple selection methods

// 1) cl(document.getElementsByClassName())
// 2) cl(document.getElementsByTagName())
// 3) cl(document.querySelectorAll())



const info = document.getElementById('info');
cl(info, typeof info);



//get the html and text

// let info01 = info.innerHTML;
// let info01 = info.innerText;
// let info01 = info.textContent;
// cl(info01);

//set the html and text

// info.innerHTML = '<p> Hello world </p>';
// info.innerHTML = '<strong> Hello world 01 </strong>';
// info.innerText = 'I love javascript';
// info.textContent = 'I love javascript';


const textInfo = document.getElementById('textInfo');

cl(textInfo, typeof textInfo);

// textInfo.classList.remove('text-white');
// textInfo.classList.remove('bg-primary');
// textInfo.classList.add('bg-success');
// textInfo.classList.add('text-danger');



const box = document.getElementById('box');

box.style.width = '300px';
box.style.height = '300px';
box.style.backgroundColor = 'red'




















// cl(document.URL);
// document.title = "DOM";
// cl(document.images);
// cl(document.all);
// cl(document.domain);
// cl(document.links)



// let person = {
//     fname : "sachin",
//     lname : "Tendulkar",
//     fullname : () =>{
//         return `${person.fname} ${person.lname}`
//     }
// }


// cl(person.fullname());
// cl(person, typeof person);
// cl(person.fname, typeof person.fname);


