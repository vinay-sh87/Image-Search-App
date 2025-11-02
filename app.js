const accessKey = "qvykQJacaph_Oa1mtC4vNcDQy8BePELws9Wnx8yNFPk";

const formEl = document.querySelector('form');
const query = document.getElementById('search-input');
const result = document.querySelector('.search-results');
const showMore = document.getElementById('show-more-button');

let inputData = "";
let page = 1;

async function searchImages() {
    inputData = query.value;
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${accessKey}`;

    const response = await fetch(url);
    const data = await response.json();
    console.log(data);

    if (page === 1) {
        result.innerHTML = "";
    }

    const results = data.results;

    results.map((res) => {
        result.innerHTML += `
        <div class="search-result">
          <img
            src="${res.urls.small}"
            alt="${res.alt_description}"
          />
          <a
            href="${res.links.html}"
            target="_blank"
            rel="noopener noreferrer"
            >${res.alt_description}</a
          >
          <div class="creator-details">
            <img src="${res.user.profile_image.small}" alt="${res.user.name}">
            <div class="details">
                <h5>${res.user.name}</h5>
                <p>${res.user.username}</p>
            </div>
          </div>
        </div>`
    });

    page++;
    if (page > 1) {
        showMore.style.display = "block";
    }

}

formEl.addEventListener('submit', (event) => {
    event.preventDefault();
    page = 1;
    searchImages();
});

showMore.addEventListener('click', () => {
    searchImages();
})