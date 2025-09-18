function getWeather(){
    let city=document.getElementById("city");
    showWeather(city.value);
}

async function showWeather(city){
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
    const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'e58a62ece9mshb2aed08a36dfeadp11baf1jsn0701a4434af8',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
    if (!response) {
        throw new Error(`Weather data not found for city: ${city}`);
    }
	const result = await response.json();
	getData(result);
} catch (error) {
	console.error(error);
}
    
}

function getData(result){
    let item=document.getElementById("main");
    item.innerHTML=`
    <p>City:${result.name}</p>
    <p>Temperture:${result.main.temp}</p>`    
}   

        