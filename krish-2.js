const quote = document.getElementById("quote");
const author = document.getElementById("author");
const menuBtn = document.getElementById("hidden-menu");
const sidebar = document.getElementById("sidebar");
const api_url = "https://corsproxy.io/?https://api.quotable.io/random";

menuBtn.addEventListener("click", function () {
    sidebar.classList.toggle("active");
});


async function getquote() {
    try {
        const response = await fetch(
          "https://corsproxy.io/?https://api.quotable.io/random"
        );
        const data = await response.json();

        quote.innerText = data.content;
        author.innerText = "- " + data.author;
    } catch (error) {
        quote.innerText = "Quote could not be loaded";
        author.innerText = "author";
        console.error(error);
    }
}

getquote();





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

