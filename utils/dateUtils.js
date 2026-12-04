// Konverterer en dato fra formatet DD/MM/YYYY
// til et JavaScript Date-objekt.
export const parseDate = (dateString) => {

  // Hvis der ikke findes en dato, returneres null.
  if (!dateString) {
    return null;
  }

  // Deler datoen op ved "/".
  const parts = dateString.split('/');

  // Datoen skal bestå af dag, måned og år.
  if (parts.length !== 3) {
    return null;
  }

  // Konverterer værdierne til tal.
  const day = Number(parts[0]);
  const month = Number(parts[1]);
  const year = Number(parts[2]);

  // Kontrollerer at værdierne faktisk er tal.
  if (
    Number.isNaN(day) ||
    Number.isNaN(month) ||
    Number.isNaN(year)
  ) {
    return null;
  }

  // Opretter datoen.
  const date = new Date(
    year,
    month - 1,
    day
  );

  // Kontrollerer at datoen faktisk matcher inputtet.
  if (
    date.getDate() !== day ||
    date.getMonth() !== month - 1 ||
    date.getFullYear() !== year
  ) {
    return null;
  }

  // Nulstiller klokkeslættet.
  date.setHours(0, 0, 0, 0);

  // Returnerer datoen.
  return date;
};


// Beregner antal dage fra i dag
// til en bestemt returfrist.
export const calculateDaysLeft = (dateString) => {

  // Konverterer returfristen.
  const deadline = parseDate(dateString);

  // Stopper hvis datoen er ugyldig.
  if (!deadline) {
    return null;
  }

  // Henter dags dato.
  const today = new Date();

  // Fjerner klokkeslættet.
  today.setHours(0, 0, 0, 0);

  // Beregner forskellen i millisekunder.
  const difference =
    deadline.getTime() - today.getTime();

  // Konverterer millisekunder til hele dage.
  return Math.ceil(
    difference / (1000 * 60 * 60 * 24)
  );
};


// Formaterer et Date-objekt til DD/MM/YYYY.
export const formatDate = (date) => {

  // Henter dagen.
  const day =
    String(date.getDate()).padStart(2, '0');

  // Henter måneden.
  const month =
    String(date.getMonth() + 1).padStart(2, '0');

  // Henter året.
  const year =
    date.getFullYear();

  // Returnerer dansk datoformat.
  return `${day}/${month}/${year}`;
};