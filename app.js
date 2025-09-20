//https://api.openweathermap.org/data/2.5/weather?appid=69fa1a7b5045998b89d0a2359c27e255&units=metric&q=yangon

let form = document.querySelector('form')
let city = document.getElementById('city');
let id_key = '69fa1a7b5045998b89d0a2359c27e255' ;
// --------------------------------------------------------
// dom 
let cityname = document.querySelector('.cityname');
let tempdata = document.querySelector('.tempdata');
let winddata = document.querySelector('.winddata');
let humiditydata = document.querySelector('.humiditydata');
let sealeveldata = document.querySelector('.sealeveldata');
let icon = document.querySelector('.icon');
let main = document.querySelector('.main');
let forecastDom = document.getElementById('forecast_section')
let forecastArr = [];
const weekDaysFull = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

form.addEventListener('submit',function(e){
    forecastArr = [];
    e.preventDefault()
    let citydata = fetchdata(city.value).then(data=>{
        if(data.cod == 404){
            window.alert(data.message);
            return;
        }
        forecastDom.innerHTML = ''
        loadtodom(data);
        forecast(data.id)
    });
    city.value = '';
    city.focus();
})

let fetchdata = async (city)=>{ 
    let url = `https://api.openweathermap.org/data/2.5/weather?appid=${id_key}&units=metric&q=${city}`;
    try{
        const res = await fetch(url)
        const result = await res.json();
        return result;
    }catch{
        return;
    }
}

function loadtodom(data){
    let date = new Date();
    console.log(date.getDay());
    let dayname = weekDaysFull[date.getDay()];

    cityname.innerHTML = data.name;
    tempdata.innerHTML = data.main.temp.toFixed(1) + ' <span>&deg;C</span>';
    winddata.innerHTML = `Speed: ${data.wind.speed} m/s, Direction: ${data.wind.deg} <span>&deg;C</span>`;
    humiditydata.innerHTML = `Humidity: ${data.main.humidity}%`;
    sealeveldata.innerHTML =  `Sea Level: ${data.main.sea_level} hPa`;
    icon.setAttribute('src',`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`)
    main.innerHTML = `<span class='fs-5 text-dark'> ${dayname} - </span> ${data.weather[0].main} <span>( ${data.weather[0].description} )</span>`
} 


fetchdata('yangon').then((data) => {
  loadtodom(data);
  forecast(data.id)
});


// forecast function 
async function forecast(id){
  let url = `https://api.openweathermap.org/data/2.5/forecast?id=${id}&appid=${id_key}&units=metric`;
  let res = await fetch(url);
  let data = await res.json()
    forecastdata = data.list;
  
    forecastdata.forEach(item => {
        let hour = new Date(item.dt_txt).getHours();
        if(hour == 18){
            forecastArr.push(item)
        }
    });
    forecastArr.shift();
    console.log(forecastArr)
    
    // load to dom 
    forecastArr.forEach((data)=>{
      
    let forecast = `
<div class="col col-6 col-md-3">
  <div class="card rounded-3 shadow-sm" style="min-height:200px;">
    <div class="card-body d-flex flex-column justify-content-center align-items-center text-center p-2">
      <img 
        src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" 
        alt="Weather Icon" 
        class="img-fluid mb-2" 
        style="width: 50px; height: 50px;"
      >
      <h6 class="fw-bold mb-1">
        ${data.main.temp.toFixed(1)} <span>&deg;C</span>
      </h6>
      <p class='mb-0'>${weekDaysFull[new Date(data.dt_txt).getDay()]}</p>
      <p class="small mb-0">
        ${data.weather[0].main} 
        <span class="text-muted">(${data.weather[0].description})</span>
      </p>
    </div>
  </div>
</div>
`;
        forecastDom.innerHTML += forecast;
    })
    
}


