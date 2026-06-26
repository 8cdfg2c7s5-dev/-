const ROUND_NAMES = ["סבב 32", "שמינית גמר", "רבע גמר", "חצי גמר", "גמר"];
const TEAMS_IN_ROUND_1 = 32;

const SAMPLE_TEAMS = [
  "ברזיל", "סרביה", "ארגנטינה", "צ'ילה", "ספרד", "פורטוגל", "גרמניה", "צרפת",
  "אנגליה", "הולנד", "בלגיה", "קרואטיה", "אורוגוואי", "קולומביה", "מקסיקו", "ארה\"ב",
  "יפן", "דרום קוריאה", "מרוקו", "סנגל", "גאנה", "ניגריה", "מצרים", "אלג'יריה",
  "איטליה", "שוויץ", "פולין", "דנמרק", "אוסטרליה", "קנדה", "אקוודור", "פרו"
];

let matches = [];

function initBracket() {
  matches = [];
  let count = TEAMS_IN_ROUND_1 / 2;
  for (let r = 0; r < ROUND_NAMES.length; r++) {
    const round = [];
    for (let i = 0; i < count; i++) {
      round.push({ teams: ["", ""], winner: null });
    }
    matches.push(round);
    count = count / 2;
  }
  render();
}

function getDisplayTeam(r, i, s) {
  if (r === 0) {
    return matches[0][i].teams[s];
  }
  const prevMatch = matches[r - 1][2 * i + s];
  if (prevMatch.winner === null) return null;
  return getDisplayTeam(r - 1, 2 * i + s, prevMatch.winner);
}

function setWinner(r, i, s) {
  const name = getDisplayTeam(r, i, s);
  if (!name) return;
  matches[r][i].winner = s;
  render();
}

function setRound1Team(i, s, value) {
  matches[0][i].teams[s] = value;
  render();
}

function render() {
  const bracket = document.getElementById("bracket");
  bracket.innerHTML = "";

  for (let r = 0; r < ROUND_NAMES.length; r++) {
    const roundEl = document.createElement("div");
    roundEl.className = "round";

    const title = document.createElement("div");
    title.className = "round-title";
    title.textContent = ROUND_NAMES[r];
    roundEl.appendChild(title);

    matches[r].forEach((match, i) => {
      const matchEl = document.createElement("div");
      matchEl.className = "match";

      for (let s = 0; s < 2; s++) {
        const teamEl = document.createElement("div");
        const name = getDisplayTeam(r, i, s);
        const isWinner = match.winner === s;
        teamEl.className = "team" + (isWinner ? " winner" : "") + (!name && r > 0 ? " tbd" : "");

        if (r === 0) {
          const input = document.createElement("input");
          input.type = "text";
          input.placeholder = `נבחרת ${i * 2 + s + 1}`;
          input.value = match.teams[s];
          input.addEventListener("input", (e) => setRound1Team(i, s, e.target.value));
          teamEl.appendChild(input);
          teamEl.addEventListener("click", () => setWinner(r, i, s));
        } else {
          teamEl.textContent = name || "TBD";
          if (name) {
            teamEl.addEventListener("click", () => setWinner(r, i, s));
          }
        }

        matchEl.appendChild(teamEl);
      }

      roundEl.appendChild(matchEl);
    });

    bracket.appendChild(roundEl);
  }
}

function fillSample() {
  SAMPLE_TEAMS.forEach((name, idx) => {
    const i = Math.floor(idx / 2);
    const s = idx % 2;
    matches[0][i].teams[s] = name;
  });
  render();
}

document.getElementById("reset-btn").addEventListener("click", initBracket);
document.getElementById("random-btn").addEventListener("click", fillSample);

initBracket();
