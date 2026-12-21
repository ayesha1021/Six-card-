export default function TripCard(props)
{
    return(
        <div className="trip-card">
            <img src={props.imageUrl}
            alt={props.name}/>
            <h2>{props.name}</h2>
            <p>{props.description}</p>
            <p>Price: AED{props.price}</p>
            <p>Duration: {props.duration}</p>
            <p>Description:{props.description}</p>
        </div>
    );

};
