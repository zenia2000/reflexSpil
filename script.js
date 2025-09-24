
// Positionerer knappen tilfældigt på skærmen når den trykkes

const knap = document.getElementById("myButton") // Henter knappen med id "myButton"
{
    knap.addEventListener("click", () => {
        const x = Math.random() * (window.innerWidth - knap.offsetWidth); // Sørger for at knappen ikke går ud over skærmen
        const y = Math.random() * (window.innerHeight - knap.offsetHeight); // Sørger for at knappen ikke går ud over skærmen
        knap.style.position = "absolute"; // Sørger for at knappen kan flyttes frit
        knap.style.left = `${x}px`; // Bestemmer den vandrette position
        knap.style.top = `${y}px`; // Bestemmer den lodrette position
    });
};


// Måler reaktionstiden når knappen trykkes

let timeStart; // Definerer timeStart globalt
let tid = []; // Opretter et array til at gemme reaktionstiden
let lastClick = null; // Gemmer tidspunkt for sidste klik
timeStart = Date.now(); // Starter tidtagningen når siden indlæses



knap.addEventListener("click", () => {
    const timeStamp = Date.now(); // Fanger tidspunktet for klik
    const reactionTime = timeStamp - timeStart; // Beregner reaktionstiden

    tid.push(reactionTime); // Tilføjer reaktionstiden til arrayet

    for (let i = 0; i < tid.length; i++) {
        console.log(`Tid siden start: ${reactionTime} millisekunder`); // Udskriver tid siden start
    }
    
    if (lastClick !== null) {
      const diff = timeStamp - lastClick; // Beregner forskellen siden sidste klik
      console.log(`Din reaktionstid er: ${diff} millisekunder`);
    } else {
      console.log("Første klik registreret – klik igen for at se forskel.");
    }


  lastClick = timeStamp; // Opdaterer til dette klik

    if (tid.length > 10) {
        // Beregn gennemsnit
      const sum = tid.reduce((acc, t) => acc + t, 0); // Beregner summen af alle reaktionstider
      const gennemsnit = sum / tid.length; // Beregner gennemsnittet
          // Beregn hurtigste og langsomste tid
          const hurtigste = Math.min(...tid); // Finder den hurtigste tid
          const langsomste = Math.max(...tid); // Finder den langsomste tid
          document.getElementById("hurtigsteTid").innerText = `${hurtigste} millisekunder`; // Opdaterer hurtigste tid i DOM
          document.getElementById("langsommesteTid").innerText = `${langsomste} millisekunder`; // Opdaterer langsomste tid i DOM
          document.getElementById("gennemsnitTid").innerText = `${gennemsnit.toFixed(2)} millisekunder`; // Opdaterer gennemsnit i DOM
    }
});