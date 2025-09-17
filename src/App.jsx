// src/App.jsx
import { useState } from "react";
import "./App.css";

const App = () => {
  const [team, setTeam] = useState([]);
  const [money, setMoney] = useState(100);
  const [zombieFighters, setZombieFighters] = useState([
    {
      id: 1,
      name: 'Survivor',
      price: 12,
      strength: 6,
      agility: 4,
      img: 'https://i.ytimg.com/vi/F1D_5H8NVT8/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAnbZHoOxgH_oFeyfCWDaAOx3wg4w',
    },
    {
      id: 2,
      name: 'Scavenger',
      price: 10,
      strength: 5,
      agility: 5,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRYoHAS2D6RSmd18A3_SefpybctHJq7oPvhA&s',
    },
    {
      id: 3,
      name: 'Shadow',
      price: 18,
      strength: 7,
      agility: 8,
      img: 'https://i.imgur.com/M7AzH.png',
    },
    {
      id: 4,
      name: 'Tracker',
      price: 14,
      strength: 7,
      agility: 6,
      img: 'https://imgix.ranker.com/list_img_v2/5091/2565091/original/best-zombies-in-anime?auto=format&q=50&fit=crop&fm=pjpg&dpr=2&crop=faces&h=185.86387434554973&w=355',
    },
    {
      id: 5,
      name: 'Sharpshooter',
      price: 20,
      strength: 6,
      agility: 8,
      img: 'https://i.ytimg.com/vi/F1D_5H8NVT8/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAnbZHoOxgH_oFeyfCWDaAOx3wg4w',
    },
    {
      id: 6,
      name: 'Medic',
      price: 15,
      strength: 5,
      agility: 7,
      img: 'https://i.quotev.com/apv6aqefaaaa.jpg',
    },
    {
      id: 7,
      name: 'Engineer',
      price: 16,
      strength: 6,
      agility: 5,
      img: 'https://cdnb.artstation.com/p/assets/images/images/038/021/929/large/beombae-20210128-22.jpg?1621959686',
    },
    {
      id: 8,
      name: 'Brawler',
      price: 11,
      strength: 8,
      agility: 3,
      img: 'https://i.ytimg.com/vi/F1D_5H8NVT8/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAnbZHoOxgH_oFeyfCWDaAOx3wg4w',
    },
    {
      id: 9,
      name: 'Infiltrator',
      price: 17,
      strength: 5,
      agility: 9,
      img: 'https://i.ytimg.com/vi/F1D_5H8NVT8/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAnbZHoOxgH_oFeyfCWDaAOx3wg4w',
    },
    {
      id: 10,
      name: 'Leader',
      price: 22,
      strength: 7,
      agility: 6,
      img: 'https://i.ytimg.com/vi/F1D_5H8NVT8/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAnbZHoOxgH_oFeyfCWDaAOx3wg4w',
    },
  ]);

  const isZero = team.length === 0;

  const handleAddFighter = (fighter) => {
    //check the pot before adding a fighter
    if (money >= fighter.price) {
      //You’ll also need to remove the character from the zombieFighters state so they can’t be added again. To do this, you’ll need to determine which character needs to be removed. Notice how each fighter has a unique id? Maybe you could use that to help you decide which one needs to be removed.

      if (!team.some((teamMember) => teamMember.id === fighter.id)) {
        //When you click Add on a character, this function should add the selected character’s object to the existing team state array. This is how you build your team.
        setTeam([...team, fighter]);
        setMoney(money - fighter.price); //subtract from the pot
        const newZombies = zombieFighters.filter(
          (zombie) => zombie.id !== fighter.id
        );
        //Once the character to be removed is identified, the zombieFighters state should be updated to exclude this character. This can be achieved by creating a new array that filters out the selected character. Once you have the new array, use it to set the zombieFighters state.
        setZombieFighters(newZombies);
      }
    } else {
      alert("Not enough money!");
    }
  };

  const totalStrength = team.reduce((accumulator, currentStrength) => {
    return accumulator + currentStrength.strength;
  }, 0);

  //   //Create a regular variable named totalStrength. This does not need to be a state variable.
  // Calculate the total strength of the team and assign it to the totalStrength variable. This calculation should sum up the strength values of all characters currently on the team!
  // Show the value of totalStrength in the UI. If the team array is empty, totalStrength should be 0.

  //do the same with agility
  const totalAgility = team.reduce((accumulator, currentAgility) => {
    return accumulator + currentAgility.agility;
  }, 0);

  ///Create a function named handleRemoveFighter(). It should accept a fighter object as an argument. This handler function is key to managing your team. This function enables you to remove characters and adjust your total money.
  const handleRemoveFighter = (fighter) => {
    const newTeam = team.filter(
      (teamMember) => teamMember.id !== fighter.id
    );

    setMoney(money + fighter.price);

    setZombieFighters([...zombieFighters, fighter]);

    setTeam(newTeam);
  };

  ///react part
  return (
    <div className="App">
      <h2>Money left: ${money}</h2>
      <h2>Strength: {totalStrength}</h2>
      <h2>Agility: {totalAgility}</h2>

      <h2>Available Fighters-利用可能な戦闘機</h2>
      <ul>
        {zombieFighters.map((fighter) => (
          <li key={fighter.id}>
            <img src={fighter.img} alt={fighter.name} />
            <h3>{fighter.name}</h3>
            <p>Price: ${fighter.price}</p>
            <p>Strength: {fighter.strength}</p>
            <p>Agility: {fighter.agility}</p>
            <button onClick={() => handleAddFighter(fighter)}>Add</button>
          </li>
        ))}
      </ul>

      <h2>Zombie Warriors in Your Possession-あなたの所有するゾンビ戦士</h2>
      <ul>
        {team.map((member) => (
          <li key={member.id}>
            <img src={member.img} alt={member.name} />
            <h3>{member.name}</h3>
            <p>Price: ${member.price}</p>
            <p>Strength: {member.strength}</p>
            <p>Agility: {member.agility}</p>
            <button onClick={() => handleRemoveFighter(member)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
