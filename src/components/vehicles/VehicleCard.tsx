import Link from "next/link";
import { ArrowUpRight, Bike, Gauge, Users } from "lucide-react";
import type { Vehicle } from "@/types";
import { inr } from "@/lib/utils";

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return <article className="vehicle-card">
    <Link className="vehicle-image" href={`/vehicles/${vehicle.id}`} style={{ backgroundImage: `url('${vehicle.image}')` }} aria-label={`View ${vehicle.name}`}>
      <span className={vehicle.available ? "availability" : "availability unavailable"}><i/> {vehicle.available ? "Available" : "On a booking"}</span>
      <span className="card-arrow"><ArrowUpRight size={18}/></span>
    </Link>
    <div className="vehicle-info">
      <div className="vehicle-kicker"><span>{vehicle.kind === "Bike" ? <><Bike size={12}/> Bike</> : vehicle.category === "Budget" ? "Everyday car" : vehicle.category}</span><span>{vehicle.location}</span></div>
      <h3><Link href={`/vehicles/${vehicle.id}`}>{vehicle.name}</Link></h3>
      <div className="vehicle-specs"><span><Users size={14}/>{vehicle.seats} seats</span><span><Gauge size={14}/>{vehicle.transmission}</span><span>{vehicle.fuel}</span></div>
      <div className="vehicle-price"><strong>{inr(vehicle.price)}</strong><span>/ day</span><Link href={`/booking?vehicle=${vehicle.id}`}>Reserve <ArrowUpRight size={15}/></Link></div>
    </div>
  </article>;
}
