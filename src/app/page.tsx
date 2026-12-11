import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { vehicles } from "@/data/vehicles";
import { VehicleCard } from "@/components/vehicles/VehicleCard";
import { SearchPanel } from "@/components/booking/SearchPanel";
import { AnimatedCarScene } from "@/components/layout/AnimatedCarScene";
import { AnimatedHomeSections } from "@/components/layout/AnimatedHomeSections";
import { ReviewCarousel } from "@/components/layout/ReviewCarousel";

export default function Home() {
  return <>
    <section className="hero">
      <div className="hero-image"/><div className="hero-shade"/>
      <div className="hero-content">
        <p className="eyebrow light-text"><span className="eyebrow-line"/> THE ART OF GETTING THERE</p>
        <h1>Find your<br/><em>next drive.</em></h1>
        <p className="hero-copy">A considered collection of exceptional cars.<br/>Ready when you are.</p>
        <Link className="text-link light-link" href="/fleet">Discover the fleet <ArrowRight size={16}/></Link>
      </div>
      <div className="hero-note"><span>01 / 13</span><span>RANGE ROVER VELAR · MUMBAI</span></div>
      <a className="scroll-cue" href="#search"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
    </section>

    <section className="section featured">
      <div className="section-heading"><div><p className="eyebrow">A FEW GOOD DRIVES</p><h2>Chosen for<br/><em>the feeling.</em></h2></div><Link className="text-link" href="/fleet">View all vehicles <ArrowUpRight size={17}/></Link></div>
      <div className="vehicle-grid">{vehicles.slice(0, 3).map((vehicle) => <VehicleCard key={vehicle.id} vehicle={vehicle}/>)}</div>
    </section>

    <section id="search" className="booking-wrap">
      <div className="section-label"><span>01</span> YOUR JOURNEY STARTS HERE</div>
      <SearchPanel/>
    </section>

    <AnimatedHomeSections processImage={<div className="process-image"><AnimatedCarScene/></div>}/>

    <ReviewCarousel/>
    <section className="contact-band"><div><p className="eyebrow">HERE TO HELP</p><h2>Let’s get you<br/><em>on your way.</em></h2></div><div><p>Questions about the right car, a special request, or a journey you’re planning? We’d love to help.</p><Link className="text-link" href="/contact">Talk to our team <ArrowUpRight size={16}/></Link></div></section>
  </>;
}

