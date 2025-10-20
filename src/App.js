import React, { useState } from "react";

function App() {
  const [inputs, setInputs] = useState({
    event_popularity: "",
    days_until_event: "",
    seat_quality: "",
    release_price: "",
    historical_velocity: "",
    venue_capacity: ""
  });
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setInputs({...inputs, [e.target.name]: e.target.value});
  };

  const getPrediction = async () => {
    const body = {
      event_popularity: parseFloat(inputs.event_popularity),
      days_until_event: parseInt(inputs.days_until_event),
      seat_quality: parseInt(inputs.seat_quality),
      release_price: parseFloat(inputs.release_price),
      historical_velocity: parseFloat(inputs.historical_velocity),
      venue_capacity: parseInt(inputs.venue_capacity)
    };

    const res = await fetch("http://127.0.0.1:8000/predict", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(body)
    });
    const data = await res.json();
    setResult(data.predicted_resale);
  };

  return (
    <div style={{maxWidth:500, margin:"50px auto", padding:20, border:"1px solid #ccc", borderRadius:10}}>
      <h1 style={{textAlign:"center"}}>Ticket AI</h1>
     <h2>Fyll i uppgifterna för din biljett</h2>
       <p>Appen beräknar ett uppskattat andrahandspris baserat på eventets popularitet, sittplatsens kvalitet och historisk försäljning.</p>

      <div style={{display:"flex", flexDirection:"column", gap:10}}>
        <input name="event_popularity" placeholder="Event Popularity (0-1)" value={inputs.event_popularity} onChange={handleChange}/>
        <input name="days_until_event" placeholder="Days Until Event" value={inputs.days_until_event} onChange={handleChange}/>
        <input name="seat_quality" placeholder="Seat Quality (1-5)" value={inputs.seat_quality} onChange={handleChange}/>
        <input name="release_price" placeholder="Release Price" value={inputs.release_price} onChange={handleChange}/>
        <input name="historical_velocity" placeholder="Historical Velocity" value={inputs.historical_velocity} onChange={handleChange}/>
        <input name="venue_capacity" placeholder="Venue Capacity" value={inputs.venue_capacity} onChange={handleChange}/>
      </div>

      <button style={{marginTop:20}} onClick={getPrediction}>Räkna ut andrahandspris</button>

      {result !== null && (
        <div style={{marginTop:20, fontWeight:"bold"}}>
          Prediktion: {result} kr
        </div>
      )}
    </div>
  );
}

export default App;
