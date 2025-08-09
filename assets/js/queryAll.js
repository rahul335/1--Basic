var cl = console.log;
// b) Multiple selection methods
// 3) cl(document.querySelectorAll())


// Multiple selection methods
// it return nodelist
//noodlist >> it is array like obj 

// const skillList = document.querySelectorAll('li');
// const skillList = Array.from(document.querySelectorAll('li'));
// cl(skillList, typeof skillList);


// skillList.forEach((ele) =>{
//     // cl(ele.innerHTML);
//     cl(`I love ${ele.innerText}`);

// })



// const skillList = document.querySelectorAll('#skillSet02 > li');
// cl(skillList);



const skillList = Array.from(document.querySelectorAll('#skillSet02 li:nth-child(odd)'));

cl(skillList);

skillList.forEach(ele => ele.style.backgroundColor = 'red');

const skillListEven = Array.from(document.querySelectorAll('#skillSet02 li:nth-child(even)'));

cl(skillListEven);

skillListEven.forEach(ele => ele.classList.add('bg-warning'));
cl(skillListEven);
