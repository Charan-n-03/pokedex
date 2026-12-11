import  Content from "./Content";
import pokemons from "./singleData";
import React from "react";
import "./SideSearch.css";

export default function SideSearch(props) {
  //   const poke = pokemons[1];
  //   const [poke,setpoke] = React.useState(pokemons[1]);
  const [query, setQuery] = React.useState("");
  const pokemons1 = pokemons.filter((poke) =>
    Number(query)
      ? String(poke.id).includes(query)
      : poke.name.includes(query.toLowerCase()),
  );

  //--------------------------------------------------------
  

  const pokes = pokemons1.map((poke) => (
      <Content
        key={poke.id}
        selectedPoke={props.selectedPoke}
        pokeid={poke?.id}
        pokename={poke?.name}
        pokeheight={poke?.height}
        pokeweight={poke?.weight}
        poketype1={poke?.types?.[0]?.type?.name}
        poketype2={
          poke?.types?.[1]?.type?.name ? " / " + poke.types[1].type.name : ""
        }
        pokeimage={poke?.sprites?.other["official-artwork"]?.front_default}
      />
  ));
  return (
    <div className="container">
      <div className="searchBar">
        <input
          type="text"
          placeholder="Search..."
          id="pokeSearch"
          defaultValue=""
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="pokemonContainer">{pokes}</div>
    </div>
  );
}
