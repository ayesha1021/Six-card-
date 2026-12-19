import TripCard from "./TripCard";

export default function TripList({ trips }) {
    return (
        <div className="trip-list">
            {trips.map((trip) => (
                <TripCard key={trip.id} {...trip} />
            ))}
        </div>
    );
};
