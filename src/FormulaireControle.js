import { useState } from 'react';

function ControlledForm() {
  const [formData, setFormData] = useState({
    nom: '',
    email: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Nom : ${formData.nom}, Email : ${formData.email}`);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Formulaire Contrôlé</h2>
      <input
        type="text"
        name="nom"
        value={formData.nom}
        onChange={handleChange}
        placeholder="Nom"
      />
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <button type="submit">Envoyer</button>
    </form>
  );
}

export default ControlledForm;