import './PokeStats.css'

export default function PokeStats({hp, attack, defence, specialAttack, specialDefence, speed}){
   
    return(
        <>
       
        <div className="stats">
            <div className="stats-nums">
                <p className="stats-numerical">HP: {hp}</p>
                <p className="stats-numerical">ATTACK: {attack}</p>
                <p className="stats-numerical">DEFENCE: {defence}</p>
                <p className="stats-numerical">SPECIAL-ATTACK: {specialAttack}</p>
                <p className="stats-numerical">SPECIAL-DEFENCE: {specialDefence}</p>
                <p className="stats-numerical">SPEED: {speed}</p>
            </div>
            <div className="stats-bars">
                <div className="bars"><div className="hp" style={{width:`${hp*100/255}%`}}></div></div>
                <div className="bars"><div className="attack" style={{width:`${attack*100/255}%`}}></div></div>
                <div className="bars"><div className="defence" style={{width:`${defence*100/255}%`}}></div></div>
                <div className="bars"><div className="special-attack" style={{width:`${specialAttack*100/255}%`}}></div></div>
                <div className="bars"><div className="special-defence" style={{width:`${specialDefence*100/255}%`}}></div></div>
                <div className="bars"><div className="speed" style={{width:`${speed*100/255}%`}}></div></div>
            </div>
        </div>
        </>
    )
}