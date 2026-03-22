import { useRef } from 'react';

function UncontrolledForm() {
  const formRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(formRef.current);
    const nom = formData.get('nom');
    const email = formData.get('email');
    alert(`Nom : ${nom}, Email : ${email}`);
  };

  return (
    <form ref={formRef} className="form" onSubmit={handleSubmit}>
      <h2>Formulaire Non-Contrôlé</h2>
      <input type="text" name="nom" placeholder="Nom" />
      <input type="email" name="email" placeholder="Email" />
      <button type="submit">Envoyer</button>
    </form>
  );
}

export default UncontrolledForm;