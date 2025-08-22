// Variabili con l'anno corrente e l'anno di nascita
let annoCorrente = 2025; // puoi aggiornare con l'anno attuale
let annoNascita = 1988;  // esempio di anno di nascita

// Calcolo dell'età della persona
let eta = annoCorrente - annoNascita;

// Calcolo di quanti anni mancano per arrivare a 100 anni
let anniPer100 = 100 - eta;

// Gestione del caso in cui la persona ha già più di 100 anni
if (anniPer100 < 0) {
  console.log('La persona ha già superato i 100 anni.');
} else {
  console.log(`L'età della persona è ${eta} anni. Mancano ${anniPer100} anni per raggiungere i 100.`);
}
