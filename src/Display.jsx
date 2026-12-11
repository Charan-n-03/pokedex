import "./Display.css";
import { useEffect, useState } from "react";
import pokemons from "./singleData";
import PokeStats from "./PokeStats";
import Loader from "./Loader";

export default function Display(props) {
  function randomColorGenerator() {
    const r = Math.floor(Math.random() * 255);
    const g = Math.floor(Math.random() * 255);
    const b = Math.floor(Math.random() * 255);
    const color = `rgba(${r},${g},${b},0.8)`;
    return color;
  }
  function typeColor(type) {
    const t = type.toLowerCase();
    switch (t) {
      case "normal":
        return "#A8A77A";
      case "fire":
        return "#EE8130";
      case "water":
        return "#6390F0";
      case "electric":
        return "#F7D02C";
      case "grass":
        return "#7AC74C";
      case "ice":
        return "#96D9D6";
      case "fighting":
        return "#C22E28";
      case "poison":
        return "#A33EA1";
      case "ground":
        return "#E2BF65";
      case "flying":
        return "#A98FF3";
      case "psychic":
        return "#F95587";
      case "bug":
        return "#A6B91A";
      case "rock":
        return "#B6A136";
      case "ghost":
        return "#735797";
      case "dragon":
        return "#6F35FC";
      case "dark":
        return "#705746";
      case "steel":
        return "#B7B7CE";
      case "fairy":
        return "#D685AD";
      default:
        return "#777777";
    }
  }
  const [showMoves, setShowMoves] = useState(false);
  const pokemonId = props.pokemonId;
  const [pokemon, setPokemon] = useState(
    pokemons.find((poke) => poke.id === pokemonId),
  );
  const [isLoading, setIsLoading] = useState(true);
  // console.log(pokemon);

  useEffect(() => {
    let ignore = false;
    setIsLoading(true);
    fetch(`https://pokeapi.co/api/v2/pokemon/${props.pokemonId}`)
      .then((r) => r.json())
      .then((data) => {
        if (!ignore) {
          setPokemon(data);
          setIsLoading(false);
        }
      });
    return () => {
      ignore = true;
    };
  }, [props.pokemonId]);
  const smallImages = Object.entries(pokemon?.sprites).map(([key, value]) => {
    if (typeof value == "string") {
      return <img src={value} alt={key} className="small-images" />;
    }
  });

  const moves = pokemon.moves.map((move, index) => (
    <span
      key={index}
      className="move"
      style={{ backgroundColor: randomColorGenerator() }}
    >
      {move.move.name}
    </span>
  ));
  return (
    <div className="pokemon-display">
      {isLoading && (
        <div className="loading">
          <Loader />
        </div>
      )}
      <div className="display-container">
        <img
          class="main-image"
          src={pokemon.sprites.other[["official-artwork"]].front_default}
          alt={pokemon.name}
        />
        <div className="small-container">{smallImages}</div>
      </div>
      <div className="display-container-info">
        <h1>
          <span>#{pokemon.id} </span>
          {pokemon.name.toUpperCase()}
        </h1>
        <p className="hw">Weight: {pokemon.weight / 10} Kg</p>
        <p className="hw">Height: {pokemon.height / 10} m</p>
        <span className="type-label">Type: </span>
        {pokemon.types.map((t, index) => {
          return (
            <span
              className="type"
              style={{ backgroundColor: typeColor(t.type.name) }}
              key={index}
            >
              {t.type.name.toUpperCase()}
            </span>
          );
        })}
        <p></p>

        <div>
          <span className="exp-label">EXP: </span>
          <div className="outer-exp">
            <div
              className="inner-exp"
              style={{ width: `${(pokemon.base_experience * 100) / 608}%` }}
            >
              {pokemon.base_experience}
            </div>
          </div>
        </div>
        <p className="stats-label">STATS:</p>
        <PokeStats
          hp={pokemon.stats[0].base_stat}
          attack={pokemon.stats[1].base_stat}
          defence={pokemon.stats[2].base_stat}
          specialAttack={pokemon.stats[3].base_stat}
          specialDefence={pokemon.stats[4].base_stat}
          speed={pokemon.stats[5].base_stat}
        />
        <p
          className="moves-label"
          onClick={() => setShowMoves((prev) => !prev)}
        >
          {showMoves ? "HIDE MOVES" : "SHOW MOVES"}
        </p>
        {showMoves && <div className="moves">{moves}</div>}
      </div>
    </div>
  );
}
