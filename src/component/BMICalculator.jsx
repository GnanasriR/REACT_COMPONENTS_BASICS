import React, { useEffect, useState } from 'react';
import normal from '../assets/normal.avif';
import obsese from '../assets/obsese.avif';
import overweight from '../assets/overweight.jpg';
import underwight from '../assets/underwight.webp';
function BMICalculator() {
  const [weight, setWeight] = useState();
  const [height, setHeight] = useState();
  const [bmi, setBmi] = useState(0);

  useEffect(() => {
    if (height > 0) {
  const heightInMeters = height / 100;
    const calculatedBMI = weight / (heightInMeters * heightInMeters);      setBmi(calculatedBMI);
    } else {
      setBmi(0);
    }
  }, [weight, height]);

  let category = "";
  let imgsrc =" ";

  if (bmi < 15) {
    category = "Very severely underweight";
        imgsrc =underwight;

  } else if (bmi < 16) {
    category = "Severely underweight";
        imgsrc =underwight;

  } else if (bmi < 18.5) {
    category = "Underweight";
        imgsrc =underwight;

  } else if (bmi < 25) {
    category = "Normal (healthy weight)";
        imgsrc =normal;

  } else if (bmi < 30) {
    category = "Overweight";
        imgsrc =overweight;

  } else if (bmi < 35) {
    category = "Moderately obese";
        imgsrc =obsese;

  } else if (bmi < 40) {
    category = "Severely obese";
            imgsrc =obsese;

  } else {
    category = "Very severely obese";
            imgsrc =obsese;

  }

  return (
    <div>
      <h2>BMI Calculator</h2>

      <label>Weight (kg): </label>
      <input
        type="number"
        value={weight}
        onChange={(e) => setWeight(Number(e.target.value))}
      />

      <br /><br />

      <label>Height (m): </label>
      <input
        type="number"
        step="0.01"
        value={height}
        onChange={(e) => setHeight(Number(e.target.value))}
      />

      <h3>Your BMI: {bmi}</h3>
      <h3>Category: {category}</h3>
      <p>{imgsrc && (<img src={imgsrc} alt={category} width="250" height="250"/>)}</p>
    </div>
  );
}

export default BMICalculator;