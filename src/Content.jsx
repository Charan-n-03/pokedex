import './Content.css'
export default  function Content(props) {
    return (
            <div className="item" onClick={()=>props.selectedPoke(props.pokeid)} >
                <div className="image">
                    <img src={props.pokeimage} alt={props.pokename} />
                </div>
                <div className="info">
                    <h1>#{props.pokeid} <span>{props.pokename.toUpperCase()}</span></h1>
                    <p>Height: {props.pokeheight/10} m</p>
                    <p>Weight: {props.pokeweight/10} Kg</p>
                    <p>Type: <strong>{props.poketype1.toUpperCase()}{props.poketype2.toUpperCase()}</strong></p>
                </div>
            </div>
    );
}