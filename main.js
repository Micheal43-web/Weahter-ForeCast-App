let setBtn = document.getElementById("settings");
let sets = document.getElementById("sets");
let mode = document.getElementById("mode")
let searchBtn = document.getElementById("btn");
let search = document.getElementById("search");

async function getData() {
    try {
        let cityName = search.value;

        let apiKey = "b40c5b955d7c4912e5036ee9b666edb0";
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}`);
        const data = await response.json();



        if (data.cod != 200) {
            document.getElementById("pro").innerHTML = `
            <input id="search" type="text" placeholder="City..." />
            <button id="btn"><i class="fa-solid fa-magnifying-glass"></i></button>
            <div id="tempDetail">
                <img src="Imgs/close.png" class="err">
                <h1 class="errT">Please Refresh and Try Again !</h1>
            </div>
        `
            
        } else {
            foreCast(cityName)
            document.getElementById("tempDetail").innerHTML = `

            
                <h1 id="city">${data.name},${data.sys.country}</h1>
                <h1 id="temp">${Math.round(data.main.temp - 273)}°C</h1>
                <img id="weatherImg" src="https://openweathermap.org/payload/api/media/file/${data.weather[0].icon}.png">
                <h3 id="weather">${data.weather[0].main}</h3>
                <div id="details">
                    <div id="humDetails">
                        <img class="humIcon" src="Imgs/humidity.png">
                        <h2>${data.main.humidity}%</h2>
                    </div>
                    <div id="windDetails">
                        <img class="windIcon" src="Imgs/wind.png">
                        <h2>${data.wind.speed} Km/s</h2>
                    </div>

                </div>
                
                
            
            
        
        `
        
        }
    }
    catch (err) {
        console.log("Error fetching Data " + err)
    }

}




searchBtn.addEventListener("click", getData)


async function foreCast(city) {
    let apiKey = 'b40c5b955d7c4912e5036ee9b666edb0';


    const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`);
    const data = await response.json();
    const dailyData = data.list.filter(item => item.dt_txt.includes("15:00:00"));

    const container = document.querySelector("#foreCast .casts");
    container.innerHTML = ""

    dailyData.map(item => {
        const date = new Date(item.dt * 1000).toLocaleDateString('en', { weekday: 'short' });
        const temp = Math.round(item.main.temp_min);
        const icon = `https://openweathermap.org/payload/api/media/file/${item.weather[0].icon}.png`

        container.innerHTML += `
                <div class="cast">
                    <h4 id="weatherCast">${date}</h4>
                    <img id="weatherCastImg" src="${icon}">
                    <h4 id="tempCast">${temp}°C</h4>
                </div>
        `
    })
}




setBtn.onclick = () => {
    sets.classList.toggle("hide")
}

mode.addEventListener("click",() => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")) {
        localStorage.setItem("theme","dark");
    }
    else {
        localStorage.setItem("theme","light");
    }


    
})
const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
    }





