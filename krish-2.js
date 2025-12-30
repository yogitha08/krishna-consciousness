
let count = 0;
document.getElementById("count").addEventListener("click",function(){
    count++;
    document.getElementById("krishna").textContent = count;
});

const inputbox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
document.getElementById("btn1").addEventListener("click",function addTask(){
    if(inputbox.value === ''){
        alert("You must write something");
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = inputbox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
        
    }
    inputbox.value = "";
    saveData();
});

listContainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
    saveData();
    }
    else if(e.target.tagName ==="SPAN"){ 
        e.target.parentElement.remove();
    saveData();
    }

}, false);

function saveData(){
    localStorage.setItem("data",listContainer.innerHTML);
}

function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}
showTask();