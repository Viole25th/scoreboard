let home = document.getElementById("homescr")
let guest = document.getElementById("guestscr")
let count = 0
let gcount = 0
function add1(){
    count += 1
    home.textContent = count
}

function add2(){
    count += 2
    home.textContent = count
}
function add3(){
    count += 3
    home.textContent = count
}


function gadd1(){
    gcount += 1
    guest.textContent = gcount
}
function gadd2(){
    gcount += 2
    guest.textContent = gcount
}
function gadd3(){
    gcount += 3
    guest.textContent = gcount
}






function sub1(){
    count -= 1
    home.textContent = count
}
function gsub1(){
    gcount -= 1
    guest.textContent = gcount
}