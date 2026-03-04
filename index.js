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
  //console.log(inputValue); used for testing enter button works or not

  for(let i = 0; i<city.length; i++) {
    let eachCity = city[i];
    if(inputValue === city[i].name) {
      document.querySelector('.weather-details').innerHTML=`
        City Name:${city[i].name},
        Temperature:${city[i].temp}
      `;
    }
  }
}