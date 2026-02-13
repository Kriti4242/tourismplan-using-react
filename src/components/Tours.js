import React from 'react'
import Card from './Card';

function Tours({tours,removeTour}) {
    return (
        <div className="container">
            <div>
                <h2 className="title">Plan With Love </h2>
            </div>
            <div className="cards">
                { 
                 tours.map((tour)=>{
                    return <Card key={tour.id} {...tour} removeTour={removeTour}></Card> 
                    // it is always a good practice to add key whenever you use a map function agr koi key na ho toh index bhi pass kr sakte hai pr isko achi practice nhi mana jata hai
                 } )
                }

            </div>
        </div> 
    );

}

export default Tours;