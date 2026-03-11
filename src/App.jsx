import { useState, useEffect } from "react";
import "./App.css";

function formatTime(sec) {
  const minutes = Math.floor(sec / 60);
  const seconds = sec % 60;

  return `${minutes.toString().padStart(2,"0")}:${seconds
    .toString()
    .padStart(2,"0")}`;
}

function App() {

  const [timers,setTimers] = useState([]);
  const [seconds,setSeconds] = useState("");
  const [description,setDescription] = useState("");

  useEffect(()=>{

    const interval = setInterval(()=>{

      setTimers(prev =>
        prev.map(t => {

          if(t.status === "playing" && t.time > 0){
            return {...t,time:t.time - 1};
          }

          if(t.time === 0 && t.status === "playing"){
            return {...t,status:"finished"};
          }

          return t;

        })
      );

    },1000);

    return ()=>clearInterval(interval);

  },[]);


  const addTimer = ()=>{

    if(!seconds) return;

    const newTimer = {
      id:Date.now(),
      time:parseInt(seconds),
      initial:parseInt(seconds),
      description:description,
      status:"paused"
    };

    setTimers([...timers,newTimer]);
    setSeconds("");
    setDescription("");
  };


  const updateTimer = (id,newStatus)=>{

    setTimers(
      timers.map(t =>
        t.id === id ? {...t,status:newStatus} : t
      )
    );

  };


  const stopTimer = (id)=>{

    setTimers(
      timers.map(t =>
        t.id === id
        ? {...t,time:t.initial,status:"paused"}
        : t
      )
    );

  };


  const deleteTimer = (id)=>{
    setTimers(timers.filter(t => t.id !== id));
  };


  return (
    <div className="container">

      <h1>Timers</h1>

      <div className="createCard">

        <h3>Create Timer</h3>

        <label>Seconds</label>
        <input
          type="number"
          placeholder="90"
          value={seconds}
          onChange={(e)=>setSeconds(e.target.value)}
        />

        <label>Description</label>
        <textarea
          placeholder="Focus session"
          value={description}
          onChange={(e)=>setDescription(e.target.value)}
        />

        <div className="formButtons">

          <button className="saveBtn" onClick={addTimer}>
            Save
          </button>

          <button
            className="clearBtn"
            onClick={()=>{
              setSeconds("");
              setDescription("");
            }}
          >
            Clear
          </button>

        </div>

      </div>


      <div className="timerGrid">

        {timers.map(t => (

          <div key={t.id} className="timerCard">

            <h2>{formatTime(t.time)}</h2>

            <div className="buttons">

              {t.status === "paused" && (
                <>
                  <button
                    className="playBtn"
                    onClick={()=>updateTimer(t.id,"playing")}
                  >
                    ▶
                  </button>

                  <button
                    className="deleteBtn"
                    onClick={()=>deleteTimer(t.id)}
                  >
                    🗑
                  </button>
                </>
              )}


              {t.status === "playing" && (
                <>
                  <button
                    className="pauseBtn"
                    onClick={()=>updateTimer(t.id,"paused")}
                  >
                    ⏸
                  </button>

                  <button
                    className="stopBtn"
                    onClick={()=>stopTimer(t.id)}
                  >
                    ■
                  </button>

                  <button
                    className="deleteBtn"
                    onClick={()=>deleteTimer(t.id)}
                  >
                    🗑
                  </button>
                </>
              )}


              {t.status === "finished" && (
                <>
                  <button
                    className="resetBtn"
                    onClick={()=>stopTimer(t.id)}
                  >
                    ↺
                  </button>

                  <button
                    className="deleteBtn"
                    onClick={()=>deleteTimer(t.id)}
                  >
                    🗑
                  </button>
                </>
              )}

            </div>

            <p className="desc">{t.description}</p>

            <p className={`status ${t.status}`}>
              Status: {t.status}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default App;