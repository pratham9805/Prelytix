import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Header from '../components/Header'
import SkillList from '../components/SkillList'

function App() {
  const skills = [
    { name: "JS", level: 95 },
    { name: "React", level: 80 },
    { name: "Node", level: 92 },
  ];

 
  const [stamina, setStamina] = useState(100);
  const [clickCount, setClickCount] = useState(0);

  const writeCode = () => {

    let newClickCount = clickCount + 1;
    setClickCount(newClickCount);

    let damage = 2;

   
    if (newClickCount % 5 === 0) {
      damage = 15;
    }

    let newStamina = stamina - damage;

    if (newStamina < 0) {
      newStamina = 0;
    }

    setStamina(newStamina);
  };

 

  
    return(

      <div>
        <h1>Task : 01</h1>
        <h1>Intern Name: {import.meta.env.VITE_INTERN_NAME}</h1>
        <hr></hr>
        <h1>Task : 02</h1>
        <Header/>
        <hr></hr>
    
      
      <h1>Task : 03</h1>
      <SkillList skills={skills} />

      <hr />

    <h1>Task : 04</h1>
      <h2>Stamina Burner</h2>

      <h3>Stamina: {stamina}</h3>

      <button
        onClick={writeCode}
        disabled={stamina <= 0}
        style={{
          padding: "10px 20px",
          cursor: stamina <= 0 ? "not-allowed" : "pointer",
        }}
      >
        {stamina <= 0
          ? "Burnout! Rest Required"
          : "Write Code"}
      </button>

      <hr />

        
      </div>
    
    )

}

export default App;
