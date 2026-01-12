import {
  LayoutDashboard,
  UserPlus,
  ClipboardCheck,
  CalendarCheck,
  Baby,
  HeartPulse,
  Users,
  Settings,
  AreaChart,
  FileText,
  Shield,
  Bell,
  FileInput,
  BrainCircuit,
  AlertTriangle,
  ClipboardList,
} from 'lucide-react';
import { type ChartConfig } from "@/components/ui/chart"

export const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/#', label: 'Registro', icon: UserPlus },
  { href: '/#', label: 'Admisión', icon: ClipboardCheck },
  { href: '/#', label: 'Asistencia', icon: CalendarCheck },
  { href: '/#', label: 'Seguimiento IDII', icon: Baby },
  { href: '/#', label: 'Salud y Nutrición', icon: HeartPulse },
  { href: '/#', label: 'Intervención Familiar', icon: Users },
  { href: '/#', label: 'Operaciones', icon: Settings },
  { href: '/#', label: 'Monitoreo', icon: AreaChart },
  { href: '/#', label: 'Reportes', icon: FileText },
  { href: '/#', label: 'Seguridad', icon: Shield },
  { href: '/#', label: 'Notificaciones', icon: Bell },
];

export const aiNavItems = [
    { href: '/ingestion', label: 'Ingesta Inteligente', icon: FileInput },
    { href: '/analysis', label: 'Análisis IA', icon: BrainCircuit },
]

export const statsCards = [
    { title: "Total Niños/as", value: "1,250", change: "+5.2% vs mes anterior", icon: Users },
    { title: "Asistencia Hoy", value: "92.5%", change: "-1.8% vs ayer", icon: CalendarCheck },
    { title: "Alertas Críticas", value: "12", change: "+3 nuevas hoy", icon: AlertTriangle },
    { title: "Postulaciones", value: "78", change: "15 en lista de espera", icon: ClipboardList }
];

export const recentAdmissions = [
    { id: "ADM-001", childName: "Ana Lucía Pérez", entryDate: "2023-09-01", status: "APROBADO" },
    { id: "ADM-002", childName: "Juan José García", entryDate: "2023-09-01", status: "LISTA_ESPERA" },
    { id: "ADM-003", childName: "María Emilia Torres", entryDate: "2023-08-25", status: "APROBADO" },
    { id: "ADM-004", childName: "Carlos David Romero", entryDate: "2023-08-20", status: "VALIDANDO" },
    { id: "ADM-005", childName: "Sofía Valentina Vera", entryDate: "2023-09-02", status: "POSTULADO" },
    { id: "ADM-006", childName: "Luis Felipe Mendoza", entryDate: "2023-08-15", status: "RECHAZADO" },
];

export const developmentChartData = [
  { area: "Motricidad", "Centro Bahía": 82, "Centro Guasmo": 75, date: "2024-01" },
  { area: "Lenguaje", "Centro Bahía": 78, "Centro Guasmo": 85, date: "2024-02" },
  { area: "Socio-Afectivo", "Centro Bahía": 90, "Centro Guasmo": 88, date: "2024-03" },
  { area: "Cognitivo", "Centro Bahía": 85, "Centro Guasmo": 80, date: "2024-04" },
  { area: "Adaptativo", "Centro Bahía": 75, "Centro Guasmo": 78, date: "2024-05" },
];

export const developmentChartConfig = {
  "Centro Bahía": {
    label: "Centro Bahía",
    color: "hsl(var(--chart-1))",
  },
  "Centro Guasmo": {
    label: "Centro Guasmo",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;
