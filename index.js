let text =document.getElementById("input_text")
document.forms[0].onsubmit = function (e) {
    if(text.value === "" || text.value.length <3 ){
        alert("You Must Write A Valid Name And Length Bigger Than 2 ")
        e.preventDefault()
    }
}
let menuBtn = document.getElementById("menuBtn");
let navLinks = document.getElementById("navLinks");
menuBtn.onclick =function(){
    navLinks.classList.toggle("active")
    Headers.style
}