const movies = [
  ["Iron Man", 2008, 1],
  ["The Incredible Hulk", 2008, 1],
  ["Iron Man 2", 2010, 1],
  ["Thor", 2011, 1],
  ["Captain America: The First Avenger", 2011, 1],
  ["The Avengers", 2012, 1],
  ["Iron Man 3", 2013, 2],
  ["Thor: The Dark World", 2013, 2],
  ["Captain America: The Winter Soldier", 2014, 2],
  ["Guardians of the Galaxy", 2014, 2],
  ["Avengers: Age of Ultron", 2015, 2],
  ["Ant-Man", 2015, 2],
  ["Captain America: Civil War", 2016, 3],
  ["Doctor Strange", 2016, 3],
  ["Guardians of the Galaxy Vol. 2", 2017, 3],
  ["Spider-Man: Homecoming", 2017, 3],
  ["Thor: Ragnarok", 2017, 3],
  ["Black Panther", 2018, 3],
  ["Avengers: Infinity War", 2018, 3],
  ["Ant-Man and the Wasp", 2018, 3],
  ["Captain Marvel", 2019, 3],
  ["Avengers: Endgame", 2019, 3],
  ["Spider-Man: Far From Home", 2019, 3],
  ["Black Widow", 2021, 4],
  ["Shang-Chi and the Legend of the Ten Rings", 2021, 4],
  ["Eternals", 2021, 4],
  ["Spider-Man: No Way Home", 2021, 4],
  ["Doctor Strange in the Multiverse of Madness", 2022, 4],
  ["Thor: Love and Thunder", 2022, 4],
  ["Black Panther: Wakanda Forever", 2022, 4],
  ["Ant-Man and the Wasp: Quantumania", 2023, 5],
  ["Guardians of the Galaxy Vol. 3", 2023, 5],
  ["The Marvels", 2023, 5],
  ["Deadpool & Wolverine", 2024, 5],
  ["Captain America: Brave New World", 2025, 5],
  ["Thunderbolts*", 2025, 5],
  ["The Fantastic Four: First Steps", 2025, 6],
  ["Spider-Man: Brand New Day", 2026, 6],
  ["Avengers: Doomsday", 2026, 6],
  ["Avengers: Secret Wars", 2027, 6],
  ["WandaVision (Series)", 2021, 4],
  ["The Falcon and the Winter Soldier (Series)", 2021, 4],
  ["Loki Season 1 (Series)", 2021, 4],
  ["Hawkeye (Series)", 2021, 4],
  ["Moon Knight (Series)", 2022, 4],
  ["Ms. Marvel (Series)", 2022, 4],
  ["She-Hulk: Attorney at Law (Series)", 2022, 4],
  ["Werewolf by Night (Special)", 2022, 4],
  ["The Guardians of the Galaxy Holiday Special (Special)", 2022, 4],
  ["Secret Invasion (Series)", 2023, 5],
  ["Loki Season 2 (Series)", 2023, 5],
  ["Echo (Series)", 2024, 5],
  ["Agatha All Along (Series)", 2024, 5],
  ["Daredevil: Born Again Season 1 (Series)", 2025, 5],
  ["Ironheart (Series)", 2025, 5],
  ["Eyes of Wakanda (Series)", 2025, 6],
  ["Wonder Man (Series)", 2026, 6],
  ["Daredevil: Born Again Season 2 (Series)", 2026, 6],
  ["The Punisher: One Last Kill (Special)", 2026, 6],
  ["VisionQuest (Series)", 2026, 6],
];

let watched = JSON.parse(localStorage.getItem("watched")) || {};
let ratings = JSON.parse(localStorage.getItem("ratings")) || {};
let ranking = JSON.parse(localStorage.getItem("ranking")) || [];

let phase = Number(document.body.dataset.phase || 0);

function save(name, value) {
  localStorage.setItem(name, JSON.stringify(value));
}

function countWatched(p) {
  let done = 0;
  let total = 0;
  for (let movie of movies) {
    if (p === 0 || movie[2] === p) {
      total++;
      if (watched[movie[0]]) done++;
    }
  }
  return { done: done, total: total };
}

function showProgress() {
  let box = document.getElementById("progress");
  if (box) {
    let count = countWatched(phase);
    box.textContent =
      "Watched " + count.done + " of " + count.total + " movies";
  }
}

function showMovies() {
  let list = document.getElementById("list");
  let search = document.getElementById("search").value.toLowerCase();
  let filter = document.getElementById("filter").value;
  list.innerHTML = "";

  for (let movie of movies) {
    let title = movie[0];
    if (phase !== 0 && movie[2] !== phase) continue;
    if (!title.toLowerCase().includes(search)) continue;
    if (filter === "watched" && !watched[title]) continue;
    if (filter === "unwatched" && watched[title]) continue;

    let card = document.createElement("li");
    card.className = watched[title] ? "card watched" : "card";
    card.innerHTML =
      "<h2>" +
      title +
      "</h2>" +
      "<p>" +
      movie[1] +
      ", Phase " +
      movie[2] +
      "</p>" +
      "<label><input type='checkbox'> Watched</label>" +
      "<label>My rating <select><option value='0'>No rating</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>";

    let tick = card.querySelector("input");
    let rating = card.querySelector("select");
    tick.checked = watched[title] || false;
    rating.value = ratings[title] || 0;

    tick.addEventListener("change", function () {
      watched[title] = tick.checked;
      save("watched", watched);
      showProgress();
      showMovies();
    });
    rating.addEventListener("change", function () {
      ratings[title] = Number(rating.value);
      save("ratings", ratings);
    });
    list.appendChild(card);
  }

  if (list.children.length === 0) {
    list.innerHTML = "<li>No movies found.</li>";
  }
}

if (document.getElementById("list")) {
  document.getElementById("search").addEventListener("input", showMovies);
  document.getElementById("filter").addEventListener("change", showMovies);
  showMovies();
}
showProgress();

let next = document.getElementById("next");
if (next) {
  next.textContent = "You have watched them all!";
  for (let movie of movies) {
    if (!watched[movie[0]]) {
      next.textContent = "Up next: " + movie[0];
      break;
    }
  }
}

let bars = document.getElementById("bars");
if (bars) {
  for (let p = 1; p <= 6; p++) {
    let count = countWatched(p);
    let width = (count.done / count.total) * 100;
    bars.innerHTML +=
      "<p>Phase " +
      p +
      ": " +
      count.done +
      " of " +
      count.total +
      "</p>" +
      "<div class='bar' style='width:" +
      width +
      "%'></div>";
  }

  let sum = 0;
  let number = 0;
  for (let title in ratings) {
    if (ratings[title] > 0) {
      sum += ratings[title];
      number++;
    }
  }
  document.getElementById("average").textContent =
    number > 0
      ? "Average rating: " + (sum / number).toFixed(1)
      : "No ratings yet.";

  document.getElementById("reset").addEventListener("click", function () {
    if (confirm("Clear all ticks and ratings?")) {
      localStorage.removeItem("watched");
      localStorage.removeItem("ratings");
      location.reload();
    }
  });
}

let form = document.getElementById("form");

function addButton(item, text, label, action) {
  let button = document.createElement("button");
  button.textContent = text;
  button.setAttribute("aria-label", label);
  button.addEventListener("click", function () {
    action();
    save("ranking", ranking);
    showRanking();
  });
  item.appendChild(button);
}

function swap(a, b) {
  let temp = ranking[a];
  ranking[a] = ranking[b];
  ranking[b] = temp;
}

function showRanking() {
  let list = document.getElementById("ranking");
  list.innerHTML = "";
  for (let i = 0; i < ranking.length; i++) {
    let item = document.createElement("li");
    item.textContent = ranking[i] + " ";
    if (i > 0) {
      addButton(item, "▲", "Move " + ranking[i] + " up", function () {
        swap(i, i - 1);
      });
    }
    if (i < ranking.length - 1) {
      addButton(item, "▼", "Move " + ranking[i] + " down", function () {
        swap(i, i + 1);
      });
    }
    addButton(item, "Remove", "Remove " + ranking[i], function () {
      ranking.splice(i, 1);
    });
    list.appendChild(item);
  }
}

if (form) {
  let pick = document.getElementById("pick");
  for (let movie of movies) {
    pick.add(new Option(movie[0]));
  }
  showRanking();

  form.addEventListener("submit", function (event) {
    event.preventDefault(); 
    let message = document.getElementById("message");
    if (pick.value === "") {
      message.textContent = "Please choose a movie first.";
    } else if (ranking.includes(pick.value)) {
      message.textContent = "That movie is already in your ranking.";
    } else {
      ranking.push(pick.value);
      save("ranking", ranking);
      showRanking();
      message.textContent = "Added!";
    }
  });
}

let random = document.getElementById("random");
if (random) {
  random.addEventListener("click", function () {
    let unwatched = movies.filter(function (movie) {
      return !watched[movie[0]];
    });
    let result = document.getElementById("result");
    if (unwatched.length === 0) {
      result.textContent = "You have watched them all!";
    } else {
      let number = Math.floor(Math.random() * unwatched.length);
      result.textContent = unwatched[number][0];
    }
  });

  let top = document.getElementById("top");
  for (let title of ranking.slice(0, 3)) {
    let item = document.createElement("li");
    item.textContent = title;
    top.appendChild(item);
  }
  if (ranking.length === 0) {
    top.innerHTML =
      "<li>Nothing yet. <a href='ranking.html'>Start your ranking</a></li>";
  }
}
