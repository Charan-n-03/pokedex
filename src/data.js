async function getData() {
  const data = await fetch(
    "https://pokeapi.co/api/v2/pokemon?offset=20&limit=1250",
  );
  const res = await data.json();
  return res;
}

export default getData();
