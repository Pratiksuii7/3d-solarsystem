const PLANETS_DATA = [ {
    name: "Sun",
    type: "G-Type Main-Sequence Star",
    color: "yellow-400",
    relativeData: "Relative AU: 0, Relative Speed: N/A",
    description:
      "Sun is a medium sized yellow dwarf star that is located at the center of our solar system annd is the main source of our heat and light.",
    imageAlt: "Fat Sun",
    imageURL: "/images/sun.jpeg",
    imageRequired: true,
  },
  {
    name: "Mercury",
    type: "Terrestrial Planet",
    color: "gray-400",
    relativeData: "Relative AU: 20, Relative Speed: Fastest",
    description:
      "The mercury is a small planet that is closest to the sun. It does not have its atmosphere and also doesnot have its satellite.",
    imageAlt: "Random small planet",
    imageURL: "/images/mercury.jpeg",
    imageRequired: true,
  },
  {
    name: "Venus",
    type: "Terrestrial Planet",
    color: "orange-400",
    relativeData: "Relative AU: 30, Relative Speed: High",
    description:
      "The venus is the second closest planet to the sun and the hottest planet of our solar system. It is known as earths twin planet because of it similar size. It has a tick atmosphere.",
    imageAlt: "Random small angry planet",
    imageURL: "/images/venus.jpeg",
    imageRequired: true,
  },
  {
    name: "Earth",
    type: "Terrestrial Planet",
    color: "blue-400",
    relativeData: "Relative AU: 40, Relative Speed:Moderate",
    description:
      "The Earth is our home planet, the thir closest planet and only planet where life is possible in our solar system.It has the perfect atmosphere, weather, temperature and structure to make life possible.",
    imageAlt: "The perfect one",
    imageURL: "/images/earth.jpeg",
    imageRequired: true,
  },
  {
    name: "Mars",
    type: "Terrestrial Planet",
    color: "red-500",
    relativeData: "Relative AU: 50, Relative Speed:Medium-low",
    description:
      "Mars oftenly known as 'The Red Planet', is the fourth closest planet to the sun and is about the half the size of the earth. It is considered having 2nd most life likelihood in our Solar System. It has 2 satellite i.e. phobos and deimos.",
    imageAlt: "Random small red planet",
    imageURL: "/images/mars.jpeg",
    imageRequired: true,
  },
  {
    name: "Jupiter",
    type: "Gas Giant",
    color: "amber-500",
    relativeData: "relative AU: 80, Relative Speed: Slow",
    description:
      "The Jupiter is the biggest planet of our solar system along with being the 4th furthest away planet from the Sun. It is a Gas Giant and occupies 0.1% mass of solar system (more than others combined except sun). It has a very strong magnetic field.",
    imageAlt: "Nahh, can't roast this one....",
    imageURL: "/images/jupiter.jpeg",
    imageRequired: true,
  },
  {
    name: "Saturn",
    type: "Gas Giant",
    color: "yellow-300",
    relativeData: "Relative AU: 120, Relative Speed: Very Slow",
    description:
      "The Saturn is the second biggest planet of our solar system and has beautiful rings around it(they are thicker than other gas giants). It has a lot of moons, currently it has 274 known moons. It is also the 3rd furthest away from the sun.",
    imageAlt: "The slavery promoter planet.",
    imageURL: "/images/saturn.jpeg",
    imageRequired: true,
  },
  {
    name: "Uranus",
    type: "Gas Giant",
    color: "cyan-300",
    relativeData: "Relative AU; 150, Relative Speed: Extremely Slow",
    description:
      "The Uranus is the third biggest planet of our solar system and also has the second thickest ring among gas giants. It is also the third biggest planet of our solar system. It is ridiculosly tilted at 98 degrees.",
    imageAlt: "It smeels so bad.. ughhhh",
    imageURL: "/images/uranus.jpeg",
    imageRequired: true,
  },
  {
    name: "Neptune",
    type: "Gas Giant",
    color: "blue-500",
    relativeData: "Relative AU: 180, Relative Speed: Slowest.",
    description:
      "The Neptune is located farthest away from the Sun, it is the coldest planet in our solar system. It is also the fourth biggest planet of our Solar System.",
    imageAlt: "tis random blue guy just be away from our solar system.",
    imageURL: "/images/neptune.jpeg",
    imageRequired: true,
  },
];;

function generatePlanetCard(data) {
  const imageHtmll = data.imageRequired 
    ? `<img src="${data.imageURL}" alt="${data.imageAlt}" class="celestial-image">`
    : "";
  return `
    <div class="planet-card bg-gray-800 rounded-2xl shadow-xl p-8">
        <h2 class="text-4xl font-extrabold text-${data.color} mb-4">${data.name}</h2>
        <p class="text-sm font-semibold uppercase text-gray-500 mb-4">Type: ${data.type} | ${data.relativeData}</p>
        <p class="text-gray-300 leading-relaxed">${data.description}</p>
        ${imageHtmll}
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('heavenly-bodies');
  let htmlContent = '';
  PLANETS_DATA.forEach(data => {
    htmlContent += generatePlanetCard(data);
  });
  container.innerHTML = htmlContent;
});
