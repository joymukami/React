import './Card.css'
import { useState } from 'react'
export default function Card({image, title, description}){
    const [showDetails, setshowDetails] = useState(false)

    return(
        <div className = "card"> 

       <img 
       src ={image}
       alt = {title}
       className="cardImage"

       />
       <div className="cardContent">
        <h3>{title}</h3>
        {showDetails && <p>{description}</p>}
         
         <button onClick={()=>{setshowDetails(!showDetails)}}>
            {showDetails ? "Show less": "Show more"}
         </button>
        

       </div>
       
       </div>
    )
}