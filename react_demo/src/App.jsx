import {useState} from 'react';
import WeatherDisplay from './components/WeatherDisplay';
import weatherData from './data/locations.json';
import './App.css';

function  App() {
  // State hook to track what user type in the search bar
  const [searchTerm, setSearchTerm]= useState("");
  const filteredWeather= weatherData.filter((item)=>  //filter json data based on search term
  item.city.toLowerCase().includes(searchTerm.toLowerCase())  //case insensitive
  );
  return (
    <div className="app">
      <h1 className="title">Weather Updates</h1>
      <input type="text" placeholder="Search for a city" className="search-input" onChange={(e)=> setSearchTerm(e.target.value)}  //input field that update search term
      /> 
      <div className="list-container">  
        {filteredWeather.map((item, index)=>(   //mapping through filtered list to creat UI component 
          <WeatherDisplay key={index} city={item.city} temperature={item.temperature} weather={item.weather}/>
        ))}
      </div>
    </div>
  );
}

export default App;
