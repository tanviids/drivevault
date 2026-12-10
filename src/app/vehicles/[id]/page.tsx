import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Fuel, Gauge, Users } from "lucide-react";
import { vehicles } from "@/data/vehicles";
import { VehicleCard } from "@/components/vehicles/VehicleCard";
import { inr } from "@/lib/utils";

export default async function VehicleDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const vehicle = vehicles.find((item) => item.id === id);
  if (!vehicle) notFound();
  const similar = vehicles.filter((item) => item.id !== id && item.kind === vehicle.kind).slice(0, 3);

  return <>
    <div className="detail-top"><Link href="/fleet"><ArrowLeft size={15}/> BACK TO THE FLEET</Link><span>DRIVEVAULT COLLECTION · {vehicle.category.toUpperCase()}</span></div>
    <section className="detail-hero">
      <div className="detail-photo" style={{ backgroundImage: `url('${vehicle.image}')` }}/>
      <div className="detail-copy">
        <p className="eyebrow">{vehicle.kind} · {vehicle.category} · {vehicle.location}</p>
        <h1>{vehicle.name}</h1><p>{vehicle.description}</p>
        <div className="detail-specs"><span><Users/>{vehicle.seats} seats</span><span><Gauge/>{vehicle.transmission}</span><span><Fuel/>{vehicle.fuel}</span></div>
        <div className="detail-rate"><strong>{inr(vehicle.price)}</strong><span> / day</span></div>
        <Link className="button-dark" href={`/booking?vehicle=${vehicle.id}`}>Request a booking <ArrowRight size={16}/></Link>
        <small>{vehicle.available ? "Available to request · We’ll confirm your dates" : "Currently on a booking · Ask us about similar vehicles"}</small>
      </div>
    </section>
    <section className="section detail-lower">
      <div><p className="eyebrow">THE DETAILS</p><h2>Ready for<br/><em>your kind of day.</em></h2><p>{vehicle.description} Our team will walk you through the vehicle at collection.</p><ul>{vehicle.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
      <div className="conditions"><h3>Before you set off</h3><p><b>Collection</b><br/>Bring a valid driving licence and government photo ID. The documents needed depend on the vehicle you choose.</p><p><b>Rate and deposit</b><br/>The daily rate shown is a demo estimate. A refundable deposit and any applicable charges are confirmed before collection.</p>{vehicle.kind === "Bike" && <p><b>For two-wheelers</b><br/>A correctly endorsed motorcycle licence is required. Helmet availability and distance allowance are confirmed with your branch.</p>}<Link href="/faq" className="text-link">Read rental FAQs <ArrowRight size={15}/></Link></div>
    </section>
    {similar.length > 0 && <section className="section related"><div className="section-heading"><div><p className="eyebrow">KEEP LOOKING</p><h2>More to <em>consider.</em></h2></div><Link className="text-link" href={`/fleet?category=${vehicle.kind === "Bike" ? "Bike" : vehicle.category === "Budget" ? "Budget" : vehicle.category}`}>View similar <ArrowRight size={16}/></Link></div><div className="vehicle-grid">{similar.map((item) => <VehicleCard key={item.id} vehicle={item}/>)}</div></section>}
  </>;
}
