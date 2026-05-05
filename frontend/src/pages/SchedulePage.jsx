import { useState } from "react";
import SearchSchedule from "../components/Schedule/SearchSchedule";
import TripSchedule from "../components/Schedule/TripSchedule";
import { tripSchedule } from "../lib/dataTrip";

const SchedulePage = () => {
  const [fromLocation, setFromLocation] = useState("");
  const [toLocation, setToLocation] = useState("");

  // Logic Search...
  const filteredTripSchedule = tripSchedule.filter((trip) => {
    const fromText = fromLocation.trim().toLowerCase();
    const toText = toLocation.trim().toLowerCase();

    const matchFrom =
      fromText === "" || trip.fromLocation.toLowerCase().includes(fromText);
    const matchTo =
      fromText === "" || trip.toLocation.toLowerCase().includes(toText);

    return matchFrom && matchTo;
  });

  return (
    <div className="w-full">
      <div className="max-w-[1128px] mx-auto px-3 py-8">
        <SearchSchedule
          fromLocation={fromLocation}
          setFromLocation={setFromLocation}
          toLocation={toLocation}
          setToLocation={setToLocation}
        />
        <TripSchedule filteredTripSchedule={filteredTripSchedule} />
      </div>
    </div>
  );
};

export default SchedulePage;
