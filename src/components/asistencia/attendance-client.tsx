"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { attendanceData as initialAttendanceData, childrenRecords } from "@/lib/data";
import { Check, X, Clock, Calendar as CalendarIcon, UserCheck, UserX, UserClock } from "lucide-react";
import { useRole } from "@/hooks/use-role";
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format, isSameDay } from 'date-fns';
import { es } from 'date-fns/locale';
import { cn } from "@/lib/utils";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Label } from "../ui/label";
import { ScrollArea } from "../ui/scroll-area";

type AttendanceStatus = "Presente" | "Ausente" | "Retraso";
type AttendanceRecord = { childId: string, status: AttendanceStatus, time: string | null };

const statusVariantMap: { [key in AttendanceStatus]: "default" | "destructive" | "secondary" } = {
  Presente: "default",
  Ausente: "destructive",
  Retraso: "secondary",
};

const statusIconMap: { [key in AttendanceStatus]: React.ReactNode } = {
  Presente: <UserCheck className="h-4 w-4" />,
  Ausente: <UserX className="h-4 w-4" />,
  Retraso: <UserClock className="h-4 w-4" />,
};

export function AttendanceClient() {
  const { role, center } = useRole();
  const [attendance, setAttendance] = useState<{ [key: string]: AttendanceRecord[] }>(initialAttendanceData);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [centerFilter, setCenterFilter] = useState(role === 'admin' ? "all" : center || "all");

  const handleDateChange = (date: Date | undefined) => {
    if (date) {
      setSelectedDate(date);
    }
  };

  const handleStatusChange = (childId: string, status: AttendanceStatus) => {
    const dateKey = format(selectedDate, 'yyyy-MM-dd');
    const todayAttendance = attendance[dateKey] || [];
    const existingRecordIndex = todayAttendance.findIndex(rec => rec.childId === childId);
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    let updatedRecords: AttendanceRecord[];

    if (existingRecordIndex > -1) {
      updatedRecords = todayAttendance.map((rec, index) => 
        index === existingRecordIndex ? { ...rec, status, time: status !== 'Ausente' ? time : null } : rec
      );
    } else {
      updatedRecords = [...todayAttendance, { childId, status, time: status !== 'Ausente' ? time : null }];
    }

    setAttendance({
      ...attendance,
      [dateKey]: updatedRecords,
    });
  };

  const filteredChildren = useMemo(() => childrenRecords.filter(child =>
    (centerFilter === "all" || child.center === centerFilter) &&
    (role === 'admin' || child.center === center)
  ), [centerFilter, role, center]);

  const selectedDateKey = format(selectedDate, 'yyyy-MM-dd');
  const attendanceForSelectedDate = attendance[selectedDateKey] || [];

  const getChildStatus = (childId: string): AttendanceStatus | "No Registrado" => {
    const record = attendanceForSelectedDate.find(a => a.childId === childId);
    return record ? record.status : "No Registrado";
  };
  
  const getChildById = (childId: string) => {
      return childrenRecords.find(c => c.id === childId);
  }

  const attendanceSummary = useMemo(() => {
    const summary = { Presente: 0, Ausente: 0, Retraso: 0, "No Registrado": 0 };
    filteredChildren.forEach(child => {
        const status = getChildStatus(child.id);
        summary[status]++;
    });
    return summary;
  }, [attendanceForSelectedDate, filteredChildren]);

  return (
    <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
        <div className="lg:col-span-1 flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Seleccionar Fecha</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center">
                    <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={handleDateChange}
                        className="rounded-md border"
                        locale={es}
                        disabled={(date) => date > new Date() || date < new Date("2020-01-01")}
                        initialFocus
                        modifiers={{
                           hasAttendance: Object.keys(attendance).map(dateStr => new Date(dateStr.replace(/-/g, '/'))) // Fix for timezone issues
                        }}
                        modifiersStyles={{
                           hasAttendance: { position: 'relative' }
                        }}
                        components={{
                            DayContent: (props) => {
                                const { date } = props;
                                const dateKey = format(date, 'yyyy-MM-dd');
                                const hasData = !!attendance[dateKey];
                                return (
                                <div className="relative w-full h-full flex items-center justify-center">
                                    {props.children}
                                    {hasData && <span className="absolute bottom-1 w-1 h-1 bg-primary rounded-full" />}
                                </div>
                                );
                            }
                        }}
                    />
                </CardContent>
            </Card>
            {role === 'admin' && (
                <Card>
                    <CardHeader>
                        <CardTitle>Filtrar por Centro</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <Select value={centerFilter} onValueChange={setCenterFilter}>
                            <SelectTrigger className="w-full bg-background/50">
                                <SelectValue placeholder="Filtrar por centro" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Todos los Centros</SelectItem>
                                <SelectItem value="Centro Bahía">Centro Bahía</SelectItem>
                                <SelectItem value="Centro Guasmo">Centro Guasmo</SelectItem>
                            </SelectContent>
                        </Select>
                    </CardContent>
                </Card>
            )}
             <Card>
                <CardHeader>
                    <CardTitle>Resumen del Día</CardTitle>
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
                </CardHeader>
            </Card>
        </div>
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Registro de Asistencia - {format(selectedDate, "PPP", { locale: es })}</CardTitle>
                </CardHeader>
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
                                    <RadioGroup 
                                        value={status} 
                                        onValueChange={(value) => handleStatusChange(child.id, value as AttendanceStatus)}
                                        className="flex space-x-4"
                                    >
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
