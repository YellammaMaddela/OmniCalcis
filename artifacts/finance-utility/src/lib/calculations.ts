export function calculateSimpleInterest(principal: number, rate: number, days: number, frequency: string) {
  let rateMultiplier = 0;
  if (frequency === "Daily") rateMultiplier = 1;
  else if (frequency === "Weekly") rateMultiplier = 1 / 7;
  else if (frequency === "Monthly") rateMultiplier = 1 / 30;
  else if (frequency === "Yearly") rateMultiplier = 1 / 365;

  return principal * (rate / 100) * days * rateMultiplier;
}

export function calculateBMI(heightCm: number, weightKg: number) {
  if (!heightCm || !weightKg) return 0;
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

export function getBMICategory(bmi: number) {
  if (bmi < 18.5) return "Underweight";
  if (bmi >= 18.5 && bmi < 24.9) return "Normal";
  if (bmi >= 25 && bmi < 29.9) return "Overweight";
  return "Obese";
}
