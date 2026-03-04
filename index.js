/* STATIC DATA
let city = [
  {
    name: 'London',
    temp: '25°C'
  },
  {
    name: 'Hyderabad',
    temp: '29°C'
  }
];*/
let weatherBox = document.querySelector('.weather-details');

async function updateDisplay() { //await can only be used in async function
  let inputBox = document.querySelector('.input-box');
  let inputValue = inputBox.value;
  inputValue = inputValue.trim().toLowerCase();
  //console.log(inputValue); used for testing enter button works or not

  if(!inputValue) {
    weatherBox.innerHTML = 'Enter City Name';
    return;
  }

  //USING ASYNC AND AWAIT- includes try catch finally blocks
  try {
    weatherBox.innerHTML = 'Loading....';

    let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${inputValue}&units=metric&appid=c2207ba544beb56ddfdcf99e4326043f`);
    let data = await response.json();
    console.log(data);
        
    //weatherBox.innerHTML = 'Loading....'; placing here doesn't work the response is being generated.


    if(Number(data.cod) !== 200) {
      weatherBox.innerHTML='City Not Found';
      return;
    }

    weatherBox.innerHTML=`
      <div>City Name:${data.name}</div>
      <div>Temperature:${data.main.temp}</div>
      <div>Description:${data.weather[0].description}</div>
    `;
  } catch(error) {
    weatherBox.innerHTML = 'Error Occured';
  }
  inputBox.value = "";
  /*USING fetch.then();
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${inputValue}&units=metric&appid=`)
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      document.querySelector('.weather-details').innerHTML=`
        City Name:${data.name}
        Temperature:${data.main.temp}
        Description:${data.weather[0].description}
      `;
    })
    .catch(function(error) {
      document.querySelector('.weather-details').innerHTML='Error Occured';
    })
    ;
    */

  /* STATIC DATA
  for(let i = 0; i<city.length; i++) {
    let eachCity = city[i];
    if(inputValue === eachCity.name.toLowerCase()) {//city[i].name - already we defined it using eachCity variable so use that variable directly
      document.querySelector('.weather-details').innerHTML=`
        City Name:${eachCity.name}<br>
        Temperature:${eachCity.temp}
      `;
    }
  }
    */
}
function handleEnter(event) {
  if(event.key === 'Enter') {
    updateDisplay();
  }
}