import {useState} from 'react';
import tripsData from './data/trips';
import RegionFilter from './components/RegionFilter';
import TripList from './components/TripList';
import SortButton from './components/SortButton';
import './App.css';

export default function App(){
  //Store all trips information
  const [trips, setTrips] =useState(tripsData);

  //Store the selected region
  const[selectedRegion, setSelectedRegion] = useState('All');

  //Update the selected region
  //  const handleRegionChange = (region) => {
  //       setSelectedRegion(region);
  //   };

 //sort trips by price
  const handleSort = () => {
    const sortedTrips = [...trips].sort((a,b) => a.price -b.price);
    setTrips(sortedTrips);
  };

  //filtered trips according to selected region
  const filteredTrips = trips.filter((trip) => {
     const regions = Array.isArray(trip.region)
    ? trip.region
    : [trip.region];
    return (
      selectedRegion === 'All' || regions.includes(selectedRegion)
    );
  });
  return (
    <div className="App">
      <h1>Explore Holiday Packages</h1>
      <RegionFilter selectedRegion={selectedRegion} onRegionChange={setSelectedRegion} />
      <SortButton onSort={handleSort} />
      <TripList trips={filteredTrips} />
    </div>
  );

   
}
