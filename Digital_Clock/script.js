let myhour = document.getElementsByClassName("hour")[0];
let myminute = document.getElementsByClassName("minute")[0];
let mysecond = document.getElementsByClassName("second")[0];
let ampm = document.getElementsByClassName("ampm")[0];

let dates = document.getElementsByClassName("datenum")[0];
let months = document.getElementsByClassName("month")[0];
let years = document.getElementsByClassName("year")[0];
let days = document.getElementsByClassName("day")[0];

function myclock(){
    
    const now = new Date();

    // hour minute second am/pm
    let hour = now.getHours();       //we access hour from now(variable) , come from Date()[in-built]
    let second = now.getSeconds();
    let minute = now.getMinutes();
    let am_pm = "AM";

    if(hour>=12){
        am_pm="PM"
    }
    if(hour>12){
        hour = hour-12
    }
    if(hour===0){
        hour=12
    }


    hour = hour < 10 ? "0" + hour : hour;
    minute = minute < 10 ? "0" + minute : minute;
    second = second < 10 ? "0" + second : second;

    myhour.innerText = hour;
    myminute.innerText = minute;
    mysecond.innerText= second;
    ampm.innerText = am_pm;

    // date year month day
    

    const day = ["Sunday", "Monday", "Tuesday",
    "Wednesday", "Thursday", "Friday", "Saturday"];

    const month = ["January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"];

    days.innerText = day[now.getDay()];
    dates.innerText = now.getDate();
    months.innerText = month[now.getMonth()]
    years.innerText = now.getFullYear()
    

}

setInterval(myclock,1000);
myclock();