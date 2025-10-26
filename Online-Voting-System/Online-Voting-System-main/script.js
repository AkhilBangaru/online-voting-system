// script.js
let votes = {
  Pawan: 0,
  Bob: 0,
  Nani: 0
};

function vote(candidate) {
  votes[candidate]++;
  alert(`Thank you for voting for ${candidate}!`);
}

function showResults() {
  const resultsDiv = document.getElementById('results');
  resultsDiv.innerHTML = `
    Pawan: ${votes.Pawan} votes <br>
    Bob: ${votes.Bob} votes <br>
    Nani: ${votes.Nani} votes
  `;
}
