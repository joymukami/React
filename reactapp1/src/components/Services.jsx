import Card from './Card';
import './Services.css' 
import logo from '../assets/banner.jpeg'
import oip from '../assets/banner.jpeg'
import download from '../assets/banner.jpeg'



export default function Services(){
    return(
        <section className='services'>
            <h1>View our services.</h1>
             <div className="cardContainer">

                <Card image = {logo}
                title={"Cakes"}
                description={"N/A"}/>

                <Card image = {download}
                title={"Cupcakes"}
                description={"N/A"}/>

                <Card image = {oip}
                title={"Cinnamon Rolls"}
                description={"N/A"}/>

             </div>

</section>
    )
}