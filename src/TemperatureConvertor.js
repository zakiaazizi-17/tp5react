import { useState } from 'react';
import TemperatureInput from './TemperatureInput';

function TemperatureConvertor() {
  const [tempValue, setTempValue] = useState('');

  const hasValue = tempValue !== '';
  const displayMessage = hasValue
    ? `Valeur saisie : ${tempValue} °C`
    : 'Aucune valeur saisie';

  return (
    <div style={{ textAlign: 'center' }}>
      <TemperatureInput value={tempValue} onChange={setTempValue} />
      <p>{displayMessage}</p>
    </div>
  );
}

export default TemperatureConvertor;