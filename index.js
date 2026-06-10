let count = 0;

document.getElementById("Increase").onclick = function(){
    count++;
    document.getElementById("count").textContent = count;
}

document.getElementById("decrease").onclick = function(){
    count--;
    document.getElementById("count").textContent = count;
}

document.getElementById("Reset").onclick = function(){
    count = 0;
    document.getElementById("count").textContent = count;
}