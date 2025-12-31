let a = 10;
let b = 30;
let ele = document.getElementById("Ans");
ele.onclick = function(){
 let c = a+b;
  document.getElementById("result").innerHTML = c;
};
console.log(ele);

let d = "yogitha" ;
let e = "welcome" ;
document.getElementById("btn-2").addEventListener("click",function() {
    var yogi = d + e ;
    document.getElementById("edo").textContent = yogi;
});

document.getElementById("loadimg").addEventListener("click", function () {
    document.getElementById("imges").style.display = "block";
});


let count = 0;
document.getElementById("count").addEventListener("click",function() {
    count++;

    document.getElementById("chudu").innerHTML = count;
});






