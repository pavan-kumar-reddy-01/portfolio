console.log("Portfolio Website Loaded");


const buttons = document.querySelectorAll(".card button");


buttons.forEach(button=>{

    button.addEventListener("click",()=>{

        alert("Add your GitHub project link here!");

    });

});