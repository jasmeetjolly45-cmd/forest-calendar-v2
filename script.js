const calendar = document.getElementById("calendar");
const month = document.getElementById("month");
const footer = document.getElementById("footer");

const today = new Date();

const months = [
"JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE",
"JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"
];

const monthNames = [
"January","February","March","April","May","June",
"July","August","September","October","November","December"
];

const weekdays = [
"Sunday","Monday","Tuesday",
"Wednesday","Thursday","Friday","Saturday"
];

const currentMonth = today.getMonth();
const currentYear = today.getFullYear();
const currentDate = today.getDate();

month.textContent =
`${months[currentMonth]} ${currentYear}`;

footer.textContent =
`${weekdays[today.getDay()]} • ${monthNames[currentMonth]} ${currentDate}`;

const firstDay = new Date(currentYear,currentMonth,1);

let startDay = firstDay.getDay();

startDay = startDay===0 ? 6 : startDay-1;

const totalDays =
new Date(currentYear,currentMonth+1,0).getDate();

for(let i=0;i<startDay;i++){

    const empty=document.createElement("div");

    calendar.appendChild(empty);

}

for(let day=1;day<=totalDays;day++){

    const cell=document.createElement("div");

    cell.className="day";

    cell.textContent=day;

    if(day===currentDate){

        cell.classList.add("today");

    }

    calendar.appendChild(cell);

}
