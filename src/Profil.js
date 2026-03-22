import { useContext, useState } from 'react';
import { UtilisateurContext } from './UtilisateurContext';

function Profil() {
  const { utilisateur, setUtilisateur } = useContext(UtilisateurContext);
  const [nomSaisi, setNomSaisi] = useState('');

  const seConnecter = () => {
    if (nomSaisi.trim()) {
      setUtilisateur({ nom: nomSaisi.trim(), connecte: true });
      setNomSaisi('');
    }
  };

  const deconnexion = () => {
    setUtilisateur({ nom: '', connecte: false });
  };

  return (
    <div className="profile-section">
      {utilisateur.connecte ? (
        <>
          <p>Bienvenue, {utilisateur.nom} !</p>
          <button onClick={deconnexion}>Se déconnecter</button>
        </>
      ) : (
        <>
          <p>Veuillez vous connecter.</p>
          <div className="login-form">
            <input
              type="text"
              value={nomSaisi}
              onChange={(e) => setNomSaisi(e.target.value)}
              placeholder="Votre nom"
            />
            <button onClick={seConnecter}>Se connecter</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Profil;