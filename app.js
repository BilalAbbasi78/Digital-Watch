// 24 hours Digital watch

let hrs = document.getElementById("hrs");
let min = document.getElementById("min");
let sec = document.getElementById("sec");
let mySheduletime = document.getElementById("am-or-pm");

setInterval(() => {
    let currentTime = new Date();

    hrs.innerHTML = (currentTime.getHours() < 10 ? "0" : "") + currentTime.getHours();
    min.innerHTML = (currentTime.getMinutes() < 10 ? "0" : "") + currentTime.getMinutes();
    sec.innerHTML = (currentTime.getSeconds() < 10 ? "0" : "") + currentTime.getSeconds();
}, 1000);






// 12 hours Digital watch


function changeTime() {
    let date = new Date();
    let hrs = date.getHours();
    let min = date.getMinutes();
    let sec = date.getSeconds();



    if (hrs >= 12) {
        mySheduletime.innerHTML = "PM"
        if (hrs > 12) hrs = hrs - 12;

    } else {
        mySheduletime.innerHTML = "AM"
    }
    if (hrs === 0) {
        hrs = 12;
    }

}


























