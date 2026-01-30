import './WeatherDisplay.css';
// functional component 
const WeatherDisplay=({city, temperature, weather})=>{
    return(
        //main container for a single location weather card
        <div className="weather-display">
            <h2 className="city" >{city}</h2> 
            <p className="weather-info">{temperature} | {weather}</p>  
        </div>
    );
};
export default WeatherDisplay;