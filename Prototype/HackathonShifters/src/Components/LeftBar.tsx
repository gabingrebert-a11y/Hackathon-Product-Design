import BG from "../../public/LeftTab/FondBarLeft.png";
import Book from "../../public/LeftTab/Book.png";
import Calendar from "../../public/LeftTab/Calendar.png";
import Icon from "../../public/LeftTab/Icon.png";
import MapPin from "../../public/LeftTab/Map pin.png";
import PerperClip from "../../public/LeftTab/Paperclip.png";
import Sliders from "../../public/LeftTab/Sliders.png";
import User from "../../public/LeftTab/Users.png";
import PopUpBas from "../../public/PopupBas.svg";
import Favoris from "../../public/Favoris.svg";
import Classement from "../../public/Classement.svg";
import Historique from "../../public/Historique.svg";
import Agenda from "../../public/Calendar.svg";
import Index from "../../public/Index.svg";

import { useState } from 'react';
import Analyse from "./Analyse";

function OpenNextPopup({fermer, type}){
  return (
    <div className="fixed inset-0 z-[70] ml-[21%] mt-[-17%] flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={fermer}>
      
    {type === "Favoris" && (
      <img src={Favoris} alt="Historique" className="w-full max-w-md -translate-y-[70px] -translate-x-[-5px]" />
    )}
    {type === "Classement" && (
      <img src={Classement} alt="Historique" className="w-[750px] -translate-y-[339px] -translate-x-[-5px]" />
    )}
    {type === "Historique" && (
      <img src={Historique} alt="Historique" className="w-full max-w-md -translate-y-[-110px] -translate-x-[-5px]" />
    )}

    </div>
  )
}


function OpenPoPup({ fermer, type }) {
  
  const [activePopupType, setActivePopupType] = useState(null);

  const handleOpenMapDeux = (leType) => {
    setActivePopupType(leType);
  };  

  return (
    
    <>
    <div className="fixed inset-0 z-[60] ml-[6%] mt-[-10%] flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={fermer}>
      
      <div 
        className="relative bg-white p-4 rounded-2xl shadow-xl w-fit" 
        onClick={(e) => e.stopPropagation()}
      >
          {type === "Icon" && (
             <img src={PopUpBas} alt="Popup Bas" className="w-[300px]" /> 
          )}
          {type === "Agenda" && (
             <img src={Agenda} alt="Popup Bas" className="w-[120%] mt-[-100%] ml-[-0%] " /> 
          )}
          {type === "Index" && (
             <img src={Index} alt="Popup Bas" className="w-[1350px] h-[1100px] mt-[-58%] ml-[8%]" /> 
          )}
          {type === "Analyse" && (
             <Analyse/>
          )}
          <div
              className="absolute top-[5%] left-[0.5%] w-[98%] h-[29%] cursor-pointer hover:bg-blue-500/10"
              onClick={() => handleOpenMapDeux("Favoris")} 
          ></div>

          <div
              className="absolute top-[34%] left-[0.5%] w-[98%] h-[23%] cursor-pointer hover:bg-blue-500/10"
              onClick={() => handleOpenMapDeux("Classement")}
          ></div>

          <div
              className="absolute top-[58%] left-[0.5%] w-[98%] h-[25%] cursor-pointer hover:bg-blue-500/10"
              onClick={() => handleOpenMapDeux("Historique")}
          ></div>
      </div>
    </div>

    {activePopupType && (
        <OpenNextPopup 
          type={activePopupType} 
          fermer={() => setActivePopupType(null)}
        />
    )}
    </>
  )
}

function LeftBar() {
  const [activePopup, setActivePopup] = useState(null);

  const handleTogglePopup = (leType) => {
      if (activePopup === leType) {
          setActivePopup(null);
      } else {

          setActivePopup(leType);
      }
  };

    return (
      <div className="relative w-fit h-fit">
        {/* Image de fond */}
        <img
          src={BG}
          alt="Fond Barre Left"
          className="absolute top-0 left-0 z-0"
        />

        <div className="relative z-10 flex flex-col gap-[55px] p-6 ml-[30%]">
  
          {/* Bloc 1 */}
          <div className="flex flex-col items-center mt-[60%]">
          <img src={MapPin} alt="Map Pin" className="w-10" onClick={() => handleTogglePopup("Map")}/>
            <span className="text-white text-sm mt-1">Map</span>
          </div>

  
          {/* Bloc 2 */}
          <div className="flex flex-col items-center">
            <img src={Sliders} alt="Sliders" className="w-10" onClick={() => handleTogglePopup("Analyse")} />
            <span className="text-white text-sm mt-1">Analyse</span>
          </div>

  
          {/* Bloc 3 */}
          <div className="flex flex-col items-center">
            <img src={Book} alt="Book" className="w-10" onClick={() => handleTogglePopup("Index")} />
            <span className="text-white text-sm mt-1">Data</span>
            <span className="text-white text-sm mt-1">Index</span>
          </div>

  
          {/* Bloc 4 */}
          <div className="flex flex-col items-center">
            <img src={PerperClip} alt="Paperclip" className="w-10" onClick={() => handleTogglePopup("Article")} />
            <span className="text-white text-sm mt-1">Article</span>
          </div>

  
          {/* Bloc 5 */}
          <div className="flex flex-col items-center">
            <img src={Calendar} alt="Calendar" className="w-10" onClick={() => handleTogglePopup("Agenda")}/>
            <span className="text-white text-sm mt-1">Agenda</span>
          </div>


  
          {/* Bloc 6 */}
          <div className="flex flex-col items-center">
            <img src={User} alt="Users" className="w-10" onClick={() => handleTogglePopup("Join")}/>
            <span className="text-white text-sm mt-1">Rejoindre</span>
          </div>
  
          {/* Bloc 7 */}
          <div 
          className="flex flex-col items-center mt-[80%] cursor-pointer hover:scale-110 transition" 
          onClick={() => handleTogglePopup("Icon")}
          >

          <img src={Icon} alt="Icon" className="w-10" />
          </div>
  
        </div>
        {activePopup && (
          <OpenPoPup 
            type={activePopup}
            fermer={() => setActivePopup(null)} 
          />
        )}
      </div>
    );
  }
  

export default LeftBar;
