const input = document.getElementById("text-input");
const list = document.getElementById("list-down");
const repoList = document.getElementById("repo-list");

const debounce = (fn, debounceTime) => {
  let timeOut;

  return function (...args) {
    clearTimeout(timeOut);
    timeOut = setTimeout(() => {
      return fn.apply(this, args);
    }, debounceTime);
  };
};

const searchRep = () => {
  const query = input.value;

  if (query === "") {
    list.innerHTML = "";
  } else {
    fetch(`https://api.github.com/search/repositories?q=${query}&per_page=5`)
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        list.innerHTML = "";
        data.items.forEach((repo) => {
          const li = document.createElement("li");

          li.addEventListener("click", () => {
            input.value = "";
            list.innerHTML = "";

            const liNew = document.createElement("li");
            liNew.innerHTML = `
                <div> Name: ${repo.name} </div>
                <div> Owner: ${repo.owner.login} </div>
                <div> Stars: ${repo.stargazers_count} </div>
                <button class = "btn-close">&#10005</button>
            `;

            const btnClose = liNew.querySelector(".btn-close");

            btnClose.addEventListener("click", () => {
              liNew.remove();
            });

            liNew.classList.add("repo-list-style");
            repoList.appendChild(liNew);
          });

          li.textContent = repo.name;
          li.classList.add("list-down-content");
          list.appendChild(li);
        });
      })
      .catch((err) => {
        console.log(err);
      });
  }
};

const debounceSearchRep = debounce(searchRep, 600);

input.addEventListener("input", debounceSearchRep);
