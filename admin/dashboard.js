

let currentYear = 2025;
let currentMonth = 10; 
const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function generateCalendar(year, month, events) {
  const calendar = document.querySelector('.calendar table');
  calendar.innerHTML = '';


  const daysRow = document.createElement('tr');
  ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].forEach(d=>{
    const th = document.createElement('th');
    th.textContent = d;
    daysRow.appendChild(th);
  });
  calendar.appendChild(daysRow);

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month+1, 0).getDate();

  let row = document.createElement('tr');

  for(let i=0;i<firstDay;i++) row.appendChild(document.createElement('td'));

  for(let day=1; day<=lastDate; day++){
    if(row.children.length === 7){
      calendar.appendChild(row);
      row = document.createElement('tr');
    }
    const td = document.createElement('td');
    td.textContent = day;
    const dateStr = `${year}-${(month+1).toString().padStart(2,'0')}-${day.toString().padStart(2,'0')}`;

    if(events[dateStr]){
      td.classList.add('has-event');
      td.title = events[dateStr].join(', ');
    }

    if(new Date().toDateString() === new Date(year, month, day).toDateString()){
      td.classList.add('today');
    }

    td.addEventListener('click', async () => {
      const title = prompt('Enter event title:');
      if(title) await addEvent(dateStr, title);
    });

    row.appendChild(td);
  }


  while(row.children.length<7) row.appendChild(document.createElement('td'));
  calendar.appendChild(row);


  const monthTitle = document.querySelector('.calendar h4');
  monthTitle.textContent = `Student Calendar - ${monthNames[month]} ${year}`;
}


const calendarDiv = document.querySelector('.calendar');
const navDiv = document.createElement('div');
navDiv.style.display = 'flex';
navDiv.style.justifyContent = 'space-between';
navDiv.style.marginBottom = '10px';

const prevBtn = document.createElement('button');
prevBtn.textContent = '<';
prevBtn.style.cursor = 'pointer';
const nextBtn = document.createElement('button');
nextBtn.textContent = '>';
nextBtn.style.cursor = 'pointer';

navDiv.appendChild(prevBtn);
navDiv.appendChild(nextBtn);
calendarDiv.prepend(navDiv);

prevBtn.addEventListener('click', async () => {
  currentMonth--;
  if(currentMonth<0){ currentMonth=11; currentYear--; }
  const events = await getUserEvents(currentUserEmail);
  generateCalendar(currentYear, currentMonth, events);
});

nextBtn.addEventListener('click', async () => {
  currentMonth++;
  if(currentMonth>11){ currentMonth=0; currentYear++; }
  const events = await getUserEvents(currentUserEmail);
  generateCalendar(currentYear, currentMonth, events);
});


(async function(){
  const events = await getUserEvents(currentUserEmail);
  generateCalendar(currentYear, currentMonth, events);
})();
