"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";

export function SearchPanel() {
  const router = useRouter();
  const [place, setPlace] = useState("Mumbai");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
  }, []);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(`/fleet?location=${encodeURIComponent(place)}&start=${start}&end=${end}`);
  }

  return <form className="search-panel" onSubmit={submit}>
    <label><span><MapPin size={16}/> PICK-UP LOCATION</span><select value={place} onChange={(event) => setPlace(event.target.value)}><option>Mumbai</option><option>Pune</option><option>Goa</option><option>Delhi</option></select></label>
    <label><span><CalendarDays size={16}/> PICK-UP DATE</span><input type="date" required value={start} min={today || undefined} onChange={(event) => setStart(event.target.value)}/></label>
    <label><span><CalendarDays size={16}/> RETURN DATE</span><input type="date" required value={end} min={start || today || undefined} onChange={(event) => setEnd(event.target.value)}/></label>
    <button type="submit">Explore cars <ArrowRight size={16}/></button>
  </form>;
}
