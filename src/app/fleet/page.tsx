"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { vehicles } from "@/data/vehicles";
import { VehicleCard } from "@/components/vehicles/VehicleCard";
import { readBookings } from "@/lib/bookings";
import type { Booking } from "@/types";

export default function Fleet() {
  const params = useSearchParams();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(params.get("category") || "All vehicles");
  const [location, setLocation] = useState(params.get("location") || "");
  const [transmission, setTransmission] = useState("Any transmission");
  const [fuel, setFuel] = useState("Any fuel");
  const [seats, setSeats] = useState("Any seats");
  const [max, setMax] = useState("25000");
  const [sort, setSort] = useState("Featured");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const start = params.get("start") || "";
  const end = params.get("end") || "";

  useEffect(() => setBookings(readBookings()), []);

  const filtered = useMemo(() => vehicles.filter((v) => {
    const matchesCategory = category === "All vehicles" || v.category === category || (category === "Hatchback" && v.category === "Budget");
    const matchesSearch = `${v.name} ${v.location}`.toLowerCase().includes(query.toLowerCase());
    const matchesLocation = !location || v.location.toLowerCase().includes(location.toLowerCase());
    const matchesTransmission = transmission === "Any transmission" || v.transmission === transmission;
    const matchesFuel = fuel === "Any fuel" || v.fuel === fuel;
    const matchesSeats = seats === "Any seats" || v.seats >= Number(seats);
    const matchesPrice = v.price <= Number(max);
    const clashes = start && end && new Date(end) > new Date(start) && bookings.some((b) =>
      b.vehicleId === v.id && !["Cancelled", "Completed"].includes(b.status) &&
      new Date(start) < new Date(b.end) && new Date(end) > new Date(b.start));
    return matchesCategory && matchesSearch && matchesLocation && matchesTransmission && matchesFuel && matchesSeats && matchesPrice && !clashes;
  }).sort((a, b) => sort === "Price: low to high" ? a.price - b.price : sort === "Price: high to low" ? b.price - a.price : 0),
  [category, location, query, transmission, fuel, seats, max, sort, start, end, bookings]);

  function reset() {
    setCategory("All vehicles"); setLocation(""); setTransmission("Any transmission");
    setFuel("Any fuel"); setSeats("Any seats"); setMax("25000"); setQuery("");
  }

  return <>
    <section className="page-intro">
      <p className="eyebrow">THE DRIVEVAULT COLLECTION</p>
      <h1>Find the one<br/><em>that feels right.</em></h1>
      <p>From a handy city scooter to a family car or something special for the weekend.</p>
    </section>
    <section className="fleet-page">
      <div className="fleet-toolbar">
        <label className="fleet-search"><Search size={17}/><input aria-label="Search cars and bikes" placeholder="Search cars, bikes or locations" value={query} onChange={(e) => setQuery(e.target.value)}/></label>
        <span><SlidersHorizontal size={16}/> REFINE YOUR DRIVE</span>
      </div>
      {(start || end) && <p className="date-filter-note">Showing vehicles for {start || "any pickup"} to {end || "any return"}. Availability is based on demo bookings in this browser.</p>}
      <div className="fleet-layout">
        <aside className="filters">
          <div className="filter-head">FILTERS <button onClick={reset}>RESET</button></div>
          <label className="filter-field">VEHICLE TYPE<select value={category} onChange={(e) => setCategory(e.target.value)}>{["All vehicles", "Budget", "Bike", "SUV", "Sedan", "Luxury", "Hatchback"].map((o) => <option key={o}>{o}</option>)}</select></label>
          <label className="filter-field">LOCATION<select value={location} onChange={(e) => setLocation(e.target.value)}>{["", "Mumbai", "Pune", "Goa", "Delhi"].map((o) => <option key={o} value={o}>{o || "Any location"}</option>)}</select></label>
          <Filter label="Transmission" value={transmission} set={setTransmission} options={["Any transmission", "Automatic", "Manual"]}/>
          <Filter label="Fuel type" value={fuel} set={setFuel} options={["Any fuel", "Petrol", "Diesel", "Electric"]}/>
          <Filter label="Seats" value={seats} set={setSeats} options={["Any seats", "2", "4", "5", "7"]}/>
          <label className="filter-field">MAXIMUM DAILY RATE <output>₹{Number(max).toLocaleString("en-IN")}</output><input type="range" min="500" max="25000" step="100" value={max} onChange={(e) => setMax(e.target.value)}/></label>
        </aside>
        <div className="fleet-results">
          <div className="results-head"><span>{filtered.length} VEHICLES TO EXPLORE</span><label>SORT BY <select value={sort} onChange={(e) => setSort(e.target.value)}><option>Featured</option><option>Price: low to high</option><option>Price: high to low</option></select></label></div>
          {filtered.length ? <div className="vehicle-grid">{filtered.map((vehicle) => <VehicleCard key={vehicle.id} vehicle={vehicle}/>)}</div> : <div className="empty-state"><p className="eyebrow">NO MATCHES JUST YET</p><h2>Try a different search.</h2><p>Adjust your filters and take another look through the collection.</p><button className="text-link filter-reset-link" onClick={reset}>Clear filters</button></div>}
        </div>
      </div>
    </section>
  </>;
}

function Filter({ label, value, set, options }: { label: string; value: string; set: (v: string) => void; options: string[] }) {
  return <label className="filter-field">{label.toUpperCase()}<select value={value} onChange={(e) => set(e.target.value)}>{options.map((o) => <option key={o}>{o}</option>)}</select></label>;
}
