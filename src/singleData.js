// import pokeBundle from "./data";

async function getData() {
  const data = await fetch(
    "https://pokeapi.co/api/v2/pokemon?offset=0&limit=1500",
  );
  const res = await data.json();
  return res;
}

const pokeBundle = await getData();

async function getPoke(url) {
  const data = await fetch(url);
  const res = await data.json();
  return res;
}

const bigData = pokeBundle.results.map((smtg) => {
  return getPoke(smtg.url);
});

const pokemons = await Promise.all(bigData);

export default pokemons;

// pokemons.forEach((element) => {
//   if(element.id % 2 ==  0){
//     console.log(element.id)
//     console.log(element.name)
//     console.log(element.weight)
//     console.log(element.height)
//   }
// });

// console.table(pokemons[1])
// console.log(bigData)
