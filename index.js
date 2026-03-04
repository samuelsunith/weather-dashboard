let city = [
  {
    name: 'London',
    temp: '25°C'
  },
  {
    name: 'Hyderabad',
    temp: '29°C'
  }
];

function updateDisplay() {
  let inputBox = document.querySelector('.input-box');
  let inputValue = inputBox.value;
  inputValue = inputValue.trim().toLowerCase();
  //console.log(inputValue); used for testing enter button works or not

  for(let i = 0; i<city.length; i++) {
    let eachCity = city[i];
    if(inputValue === eachCity.name.toLowerCase()) {//city[i].name - already we defined it using eachCity variable so use that variable directly
      document.querySelector('.weather-details').innerHTML=`
        City Name:${eachCity.name}<br>
        Temperature:${eachCity.temp}
      `;
    }
  }
}
function handleEnter(event) {
  if(event.key === 'Enter') {
    updateDisplay();
  }
}