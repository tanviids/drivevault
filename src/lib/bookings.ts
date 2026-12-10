import type { Booking } from "@/types";
const KEY="drivevault.bookings";
export function readBookings(): Booking[] { if(typeof window==="undefined") return []; try{return JSON.parse(localStorage.getItem(KEY)||"[]") as Booking[]}catch{return []} }
export function saveBooking(booking: Booking) { const rows=readBookings(); localStorage.setItem(KEY,JSON.stringify([booking,...rows])); }
export function overlaps(vehicleId:string,start:string,end:string,rows=readBookings()) { const a=new Date(start).getTime(),b=new Date(end).getTime(); return rows.some(r=>r.vehicleId===vehicleId&&!(["Cancelled","Completed"].includes(r.status))&&a<new Date(r.end).getTime()&&b>new Date(r.start).getTime()); }
