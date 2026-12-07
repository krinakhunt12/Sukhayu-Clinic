import {
  HeartPulse, Brain, Baby, Bone, Smile, Flower2, Sparkles, FlaskConical, BedDouble, Dna, Users,
  Phone, Mail, MapPin, Clock, Stethoscope, ShieldCheck, Ambulance, CalendarDays, Award, Microscope,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  "heart-pulse": HeartPulse, brain: Brain, baby: Baby, bone: Bone, smile: Smile, flower: Flower2,
  sparkles: Sparkles, "flask-conical": FlaskConical, bed: BedDouble, dna: Dna, users: Users,
  phone: Phone, mail: Mail, "map-pin": MapPin, clock: Clock, stethoscope: Stethoscope,
  shield: ShieldCheck, ambulance: Ambulance, calendar: CalendarDays, award: Award, microscope: Microscope,
};

export default function Icon({ name, className = "h-6 w-6", strokeWidth = 1.6 }: { name: string; className?: string; strokeWidth?: number }) {
  const C = map[name] ?? Stethoscope;
  return <C className={className} strokeWidth={strokeWidth} aria-hidden />;
}
