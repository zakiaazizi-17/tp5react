import { useState } from 'react'; 
import { UtilisateurContext } from './UtilisateurContext';
import FormulaireControle from './FormulaireControle';
import FormulaireNonControle from './FormulaireNonControle';
import './App.css';
import  TemperatureConvertor from './TemperatureConvertor'; 
import Profil from './Profil';
function App() {
  const [utilisateur, setUtilisateur] = useState({
    nom: 'zakia',
    connecte: true
  });
  return (
    <UtilisateurContext.Provider value={{ utilisateur, setUtilisateur }}>
    <div className="app-container">
      <h1 className="title">TP Formulaires React</h1>
      <div className="forms-wrapper">
        <FormulaireControle />
        <FormulaireNonControle />
        <h2>Temperature est:</h2>
<TemperatureConvertor />
<h2>Profil Utilisateur</h2>
        <Profil />
      </div>
    </div>
     </UtilisateurContext.Provider>
  );
}

export default App;