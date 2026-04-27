import {Article, Article2, Article3} from "./Article";
import {Note, Stat1, Stat2, Stat3, Stat4, Stat5} from "./Stats";
import search from '../../public/assets/search bar.png'
import exit from '../../public/assets/exit.png'
import { useState } from 'react';



const calculerScore = (qualiteAir, tempEau, nbPistes) => {
    let score = 0;

    const air = qualiteAir?.toLowerCase().trim(); 

    if (air === "bon") {
        score += 35;
    } else if (air === "moyen") {
        score += 15;
    } else {
        score += 0;
    }


    const tempCible = 20;
    const maxPointsEau = 25;
    
    const difference = Math.abs(parseFloat(tempEau) - tempCible);

    let scoreEau = maxPointsEau - (difference * 2);
    
    if (scoreEau < 0) scoreEau = 0;
    
    score += scoreEau;


    const objectifVelo = 1500;
    const maxPointsVelo = 40;
    
    const pistes = parseFloat(nbPistes) || 0; 

    if (pistes >= objectifVelo) {
        score += maxPointsVelo;
    } else {
        score += (pistes / objectifVelo) * maxPointsVelo;
    }

    return Math.round(score);
};





function Analyse() {

    const [data, setData] = useState(null);
    const city = document.getElementById("city")

    
    const searchByCode = async (codePostal) => {
        try {
            const response = await fetch(`http://localhost:3000/api/all?code_postal=${codePostal}`);

            if (!response.ok) {
                throw new Error('Erreur réseau');
            }

            const result = await response.json();
            console.log("Données reçues :", result);
            

            setData(result); 

        } catch (error) {
            console.error("Erreur lors de la récupération :", error);
        }
    };
    
    return(
        <div className="A-page">
            <div className="header">

                <div className="exit">
                    <img src={exit} alt="" className="exitBtn"/>
                </div>

                <div className="analyse">
                    <span>Analyse</span>
                </div>

                <div className="search">
                    <img src={search} alt="" className="searchBar"/>
                    <input 
                    type="text" 
                    placeholder="Tapez ici..."
                    className="absolute top-[6.7%] left-[49%] w-[20%] -translate-x-1/2 -translate-y-1/2 p-[10px] rounded-[5px] border-none focus:outline-none"
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          console.log('Touche Entrée appuyée !');
                        const valeur = e.target.value; 

                        searchByCode(valeur);
                    }
                      }}
                    />
                    {/* Pour recherche la ville  */}
                    <div className="absolute top-[4%] left-[62%] w-[3.1%] h-[5%] cursor-pointer"></div>
                </div>

            </div>

            <div className="city">
                <output name="city" id="city">{data?.velo?.villes || "Ville"}</output>
            </div>

            <div className="infos">

                <div className="articles">

                    <Article/>
                    <Article2/>
                    <Article3/>

                </div>

                <div className="resume">

                    {/* stats dynamiques */}
                    <Note valeur={calculerScore(data?.air?.lib_qual, data?.eau?.moyenne, data?.velo?.total_places) || "No Data"}/>
                    <Stat4 valeur={data?.velo?.total_places || 0} />
                    <Stat5 valeur={data?.air?.lib_qual || 0} />
                    <Stat1 valeur={data?.eau?.moyenne || 0} />
                    
                    {/* stats statiques */}
                    <Stat2/>
                    <Stat3/>
                    
                    

                </div>

            </div>
        </div>
    );
}

export default Analyse;
