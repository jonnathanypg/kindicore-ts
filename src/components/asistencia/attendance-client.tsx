
"use client";

import * as React from "react";
import { format } from 'date-fns';
import { Check, X, Clock, UserCheck, UserX, UserClock } from "lucide-react";

import { useRole } from "@/hooks/use-role";

import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Data moved directly into the component file to isolate from shared module issues.
const childrenRecords = [
  { id: "CI-0123", name: "Ana Lucía Pérez", age: "3 años", center: "Centro Bahía", lastCheck: "2024-05-15", status: "Activo" as const },
  { id: "CI-0456", name: "Juan José García", age: "4 años", center: "Centro Guasmo", lastCheck: "2024-05-12", status: "Activo" as const },
  { id: "CI-0789", name: "María Emilia Torres", age: "2 años", center: "Centro Bahía", lastCheck: "2024-05-20", status: "Activo" as const },
  { id: "CI-1011", name: "Carlos David Romero", age: "3 años", center: "Centro Guasmo", lastCheck: "2024-05-18", status: "Inactivo" as const },
  { id: "CI-1213", name: "Sofía Valentina Vera", age: "5 años", center: "Centro Bahía", lastCheck: "2024-05-21", status: "Activo" as const },
  { id: "CI-1415", name: "Luis Felipe Mendoza", age: "4 años", center: "Centro Guasmo", lastCheck: "2024-05-10", status: "Activo" as const },
];

type AttendanceRecord = { childId: string, status: "Presente" | "Ausente" | "Retraso", time: string | null };
const initialAttendanceData: { [key: string]: AttendanceRecord[] } = {
  "2024-07-28": [
    { childId: "CI-0123", status: "Presente", time: "08:05 AM" },
    { childId: "CI-0456", status: "Ausente", time: null },
    { childId: "CI-0789", status: "Presente", time: "08:15 AM" },
    { childId: "CI-1213", status: "Presente", time: "07:55 AM" },
    { childId: "CI-1415", status: "Retraso", time: "08:35 AM" },
  ],
  "2024-07-27": [
    { childId: "CI-0123", status: "Presente", time: "08:00 AM" },
    { childId: "CI-0456", status: "Presente", time: "08:20 AM" },
    { childId: "CI-0789", status: "Ausente", time: null },
  ]
};


type AttendanceStatus = "Presente" | "Ausente" | "Retraso";

export function AttendanceClient() {
  const { role, center } = useRole();
  const [attendance, setAttendance] = React.useState<{ [key: string]: AttendanceRecord[] }>(initialAttendanceData);
  const [selectedDate, setSelectedDate] = React.useState<Date>(new Date());
  const [centerFilter, setCenterFilter] = React.useState(role === 'admin' ? "all" : center || "all");

  const handleDateChange = React.useCallback((date: Date | undefined) => {
    if (date) {
      setSelectedDate(date);
    }
  }, []);

  const handleStatusChange = React.useCallback((childId: string, status: AttendanceStatus) => {
    const dateKey = format(selectedDate, 'yyyy-MM-dd');
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    setAttendance(prevAttendance => {
        const todayAttendance = prevAttendance[dateKey] || [];
        const existingRecordIndex = todayAttendance.findIndex(rec => rec.childId === childId);
        let updatedRecords: AttendanceRecord[];

        if (existingRecordIndex > -1) {
            updatedRecords = todayAttendance.map((rec, index) => 
                index === existingRecordIndex ? { ...rec, status, time: status !== 'Ausente' ? time : null } : rec
            );
        } else {
            updatedRecords = [...todayAttendance, { childId, status, time: status !== 'Ausente' ? time : null }];
        }

        return { ...prevAttendance, [dateKey]: updatedRecords };
    });
  }, [selectedDate]);

  const filteredChildren = React.useMemo(() => childrenRecords.filter(child =>
    (centerFilter === "all" || child.center === centerFilter) &&
    (role === 'admin' || child.center === center)
  ), [centerFilter, role, center]);

  const attendanceForSelectedDate = React.useMemo(() => {
      const dateKey = format(selectedDate, 'yyyy-MM-dd');
      return attendance[dateKey] || [];
  }, [selectedDate, attendance]);

  const getChildStatus = React.useCallback((childId: string): AttendanceStatus | "No Registrado" => {
    const record = attendanceForSelectedDate.find(a => a.childId === childId);
    return record ? record.status : "No Registrado";
  }, [attendanceForSelectedDate]);
  
  const attendanceSummary = React.useMemo(() => {
    const summary: Record<AttendanceStatus | "No Registrado", number> = { Presente: 0, Ausente: 0, Retraso: 0, "No Registrado": 0 };
    filteredChildren.forEach(child => {
        const status = getChildStatus(child.id);
        summary[status]++;
    });
    return summary;
  }, [filteredChildren, getChildStatus]);

  const DayContent = React.useCallback((props: {date: Date, children: React.ReactNode}) => {
      const dateKey = format(props.date, 'yyyy-MM-dd');
      const hasData = !!attendance[dateKey];
      return (
      <div className="relative w-full h-full flex items-center justify-center">
          {props.children}
          {hasData && <span className="absolute bottom-1 w-1 h-1 bg-primary rounded-full" />}
      </div>
      );
  }, [attendance]);

  return (
    <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
        <div className="lg:col-span-1 flex flex-col gap-6">
            <Card key="date-selector">
                <CardHeader><CardTitle>Seleccionar Fecha</CardTitle></CardHeader>
                <CardContent className="flex flex-col items-center">
                    <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={handleDateChange}
                        className="rounded-md border"
                        disabled={(date) => date > new Date() || date < new Date("2020-01-01")}
                        initialFocus
                        components={{ DayContent }}
                    />
                </CardContent>
            </Card>
            {role === 'admin' && (
                <Card key="center-filter">
                    <CardHeader><CardTitle>Filtrar por Centro</CardTitle></CardHeader>
                    <CardContent>
                         <Select value={centerFilter} onValueChange={setCenterFilter}>
                            <SelectTrigger className="w-full bg-background/50"><SelectValue placeholder="Filtrar por centro" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Todos los Centros</SelectItem>
                                <SelectItem value="Centro Bahía">Centro Bahía</SelectItem>
                                <SelectItem value="Centro Guasmo">Centro Guasmo</SelectItem>
                            </SelectContent>
                        </Select>
                    </CardContent>
                </Card>
            )}
             <Card key="summary">
                <CardHeader><CardTitle>Resumen del Día</CardTitle></CardHeader>
                <CardContent className="pt-4 space-y-2">
                       <div className="flex justify-between items-center text-sm">
                           <span className="flex items-center gap-2 text-green-500"><UserCheck/> Presentes:</span>
                           <span className="font-bold">{attendanceSummary.Presente}</span>
                       </div>
                        <div className="flex justify-between items-center text-sm">
                           <span className="flex items-center gap-2 text-yellow-500"><UserClock/> Retrasos:</span>
                           <span className="font-bold">{attendanceSummary.Retraso}</span>
                       </div>
                       <div className="flex justify-between items-center text-sm">
                           <span className="flex items-center gap-2 text-red-500"><UserX/> Ausentes:</span>
                           <span className="font-bold">{attendanceSummary.Ausente}</span>
                       </div>
                        <div className="flex justify-between items-center text-sm">
                           <span className="flex items-center gap-2 text-muted-foreground"><UserX/> Sin Registrar:</span>
                           <span className="font-bold">{attendanceSummary["No Registrado"]}</span>
                       </div>
                    </CardContent>
             </Card>
        </div>
        <div className="lg:col-span-2">
            <Card>
                <CardHeader><CardTitle>Registro de Asistencia - {format(selectedDate, "PPP")}</CardTitle></CardHeader>
                <CardContent>
                     <ScrollArea className="h-[600px]">
                        <Table>
                            <TableHeader className="sticky top-0 bg-background/80 backdrop-blur-sm">
                                <TableRow>
                                    <TableHead>Niño/a</TableHead>
                                    <TableHead>Estado</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                            {filteredChildren.map((child) => {
                                const status = getChildStatus(child.id);
                                return (
                                <TableRow key={child.id} className="hover:bg-white/5">
                                    <TableCell>
                                    <div className="font-medium">{child.name}</div>
                                    <div className="text-sm text-muted-foreground">{child.center}</div>
                                    </TableCell>
                                    <TableCell>
                                    <RadioGroup value={status} onValueChange={(value) => handleStatusChange(child.id, value as AttendanceStatus)} className="flex space-x-4">
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="Presente" id={`p-${child.id}`} />
                                            <Label htmlFor={`p-${child.id}`} className="flex items-center gap-1 cursor-pointer"><Check className="h-4 w-4"/> Presente</Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="Ausente" id={`a-${child.id}`} />
                                            <Label htmlFor={`a-${child.id}`} className="flex items-center gap-1 cursor-pointer"><X className="h-4 w-4"/> Ausente</Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="Retraso" id={`r-${child.id}`} />
                                            <Label htmlFor={`r-${child.id}`} className="flex items-center gap-1 cursor-pointer"><Clock className="h-4 w-4"/> Retraso</Label>
                                        </div>
                                    </RadioGroup>
                                    </TableCell>
                                </TableRow>
                                );
                            })}
                            </TableBody>
                        </Table>
                    </ScrollArea>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
