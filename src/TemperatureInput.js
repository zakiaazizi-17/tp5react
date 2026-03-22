const TemperatureInput = ({ value, onChange }) => {
  const handleInputChange = (event) => {
    const newValue = event.target.value;
    onChange(newValue);
  };

  return (
    <input
      type="number"
      value={value}
      onChange={handleInputChange}
      placeholder="Degrés Celsius"
    />
  );
};

export default TemperatureInput;