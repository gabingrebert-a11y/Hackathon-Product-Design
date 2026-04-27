import './App.css'
import './Analyse.css'
import './Article.css'

import { Map, Marker } from "pigeon-maps"
import { useState } from 'react';

import SearchBarImg from "../public/search bar.png";
import POpUpTag from "../public/Filtres.svg";
import ProcheSois from "../public/ProcheSois.svg";
import Region from "../public/Region.svg";
import Infrastructure from "../public/Infrastructure.svg";
import Note from "../public/Note.svg";
import Statistique from "../public/Statistique.svg";


import LeftBar from "./Components/LeftBar";
import Analyse from "./Components/Analyse";

// className="absolute top-[33.9%] left-[65%] w-[99%] h-[12%] cursor-pointer 
// border-2 border-red-500 bg-red-500/30"

function PopUpNext({fermer, type}){
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={fermer}>
      
      {type === "Proche" && (
        <div className="bg-white p-6 rounded-2xl shadow-2xl relative" onClick={(e) => e.stopPropagation()}>

            <img src={ProcheSois} alt="Proche de soi" className="w-full max-w-md ml-[145%] mb-[10%]" />  
        </div>
      )}

      {type === "Region" && (
        <div className="bg-white p-6 rounded-2xl shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
            <img src={Region} alt="Proche de soi" className="w-full max-w-md ml-[158%] mt-[97%] h-[300px]" />  
        </div>
      )}

      {type === "Infrastructure" && (
        <div className="bg-white p-6 rounded-2xl shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
            <img src={Infrastructure} alt="Proche de soi" className="w-full max-w-md ml-[156%] mt-[130%] h-[300px]" />   
        </div>
      )}

      {type === "Note" && (
        <div className="bg-white p-6 rounded-2xl shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
            <img src={Note} alt="Proche de soi" className="w-full max-w-md ml-[156%] mt-[155%] h-[300px]" /> 
        </div>
      )}

      {type === "Statistique" && (
        <div className="bg-white p-6 rounded-2xl shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
            <img src={Statistique} alt="Proche de soi" className="w-full max-w-md ml-[156%] mt-[188%] h-[300px]" />
        </div>
      )}
    </div>
  )
}
function PopupFiltres({ fermer }) {
  const [showNextPP, setShowNextPP] = useState(null);

  const handleToggle = (nomDuFiltre) => {
    if (showNextPP === nomDuFiltre) {
      setShowNextPP(null);
    } else {
      setShowNextPP(nomDuFiltre);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={fermer}>

      <div className="bg-white p-6 rounded-2xl shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <img src={POpUpTag} alt="Filtres options" className="w-full max-w-md ml-[65%] mt-[15%]" />
        <div
          // className="absolute top-[10%] left-[65%] w-[99%] h-[19%] cursor-pointer  hover:bg-blue-500/30 transition"
          className="absolute top-[33.9%] left-[65%] w-[99%] h-[12%] cursor-pointer"
          onClick={() => handleToggle("Proche")}
        ></div>
        <div
          // className="absolute top-[10%] left-[65%] w-[99%] h-[19%] cursor-pointer  hover:bg-blue-500/30 transition"
          className="absolute top-[46%] left-[65%] w-[99%] h-[12%] cursor-pointer"
          onClick={() => handleToggle("Region")}
        ></div>
        <div
          // className="absolute top-[10%] left-[65%] w-[99%] h-[19%] cursor-pointer  hover:bg-blue-500/30 transition"
          className="absolute top-[58%] left-[65%] w-[99%] h-[12%] cursor-pointer"
          onClick={() => handleToggle("Infrastructure")}
        ></div>
        <div
          // className="absolute top-[10%] left-[65%] w-[99%] h-[19%] cursor-pointer  hover:bg-blue-500/30 transition"
          className="absolute top-[70%] left-[65%] w-[99%] h-[12%] cursor-pointer"
          onClick={() => handleToggle("Note")}
        ></div>
        <div
          // className="absolute top-[10%] left-[65%] w-[99%] h-[19%] cursor-pointer  hover:bg-blue-500/30 transition"
          className="absolute top-[82%] left-[65%] w-[99%] h-[12%] cursor-pointer"
          onClick={() => handleToggle("Statistique")}
        ></div>
      </div>
      {showNextPP && (
        <PopUpNext type={showNextPP}
        fermer={() => setShowNextPP(false)}
        />
      )}
    </div>
  )
}




function App() {
  
  const [showTagPP, setShowTagPP] = useState(false);

  return (
    <div className="absolute inset-0 w-full h-full">
      <div className="absolute inset-0 w-full h-full z-0">
        <Map
          height={window.innerHeight}
          defaultCenter={[47.13142140677769, 2.296386619485777]}
          defaultZoom={7}
        >
        <Marker width={50} anchor={[50.62747990650868, 3.0646923888777393]} />
        <Marker width={50} anchor={[47.21784350184529, -1.542491866050675]} />
        <Marker width={50} anchor={[48.85959426868378, 2.349199494968432]} />
        <Marker width={50} anchor={[43.62042744112713, 1.534678660995202]} />
        <Marker width={50} anchor={[43.628380188247476, 4.1604110843746085]} />
        <Marker width={50} anchor={[46.195287616226636, 5.632579059233414]} />
        <Marker width={50} anchor={[49.25924490749347, 4.029678851399178]} />
        <Marker width={50} anchor={[47.0731050307543, 1.4748164266134411]} />
        </Map>
      </div>

      <div className="flex flex-row relative z-10 pointer-events-none">
        <div className="absolute left-0 top-0 mt-[4%] ml-[1%] pointer-events-auto">
          <LeftBar />
        </div>

        <div className="flex justify-center items-center h-full pointer-events-auto">
          <img
            src={SearchBarImg}
            alt="Barre de recherche"
            className="w-80 ml-[100%] mt-[3%] drop-shadow-lg"
            onClick={() => setShowTagPP(!showTagPP)}
          />
        </div>
      </div>
      {showTagPP && (
        <PopupFiltres fermer={() => setShowTagPP(false)} />
      )}
    </div>
  );  
}







export default App;