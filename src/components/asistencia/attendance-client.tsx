"use client";

import React, { useState } from "react";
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
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { attendanceData, childrenRecords } from "@/lib/data";
import { Check, X, Clock } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "../ui/label";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { useRole } from "@/hooks/use-role";

type AttendanceStatus = "Presente" | "Ausente" | "Retraso";

const statusVariantMap: { [key in AttendanceStatus]: "default" | "destructive" | "secondary" } = {
  Presente: "default",
  Ausente: "destructive",
  Retraso: "secondary",
};

const statusIconMap: { [key in AttendanceStatus]: React.ReactNode } = {
  Presente: <Check className="h-4 w-4 text-green-500" />,
  Ausente: <X className="h-4 w-4 text-red-500" />,
  Retraso: <Clock className="h-4 w-4 text-yellow-500" />,
};

export function AttendanceClient() {
  const { role, center } = useRole();
  const [attendance, setAttendance] = useState(attendanceData);
  const [filter, setFilter] = useState("");
  const [centerFilter, setCenterFilter] = useState(role === 'admin' ? "all" : center || "all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedChild, setSelectedChild] = useState<typeof childrenRecords[0] | null>(null);
  const [currentStatus, setCurrentStatus] = useState<AttendanceStatus>("Presente");

  const handleTakeAttendance = (child: typeof childrenRecords[0]) => {
    setSelectedChild(child);
    const existingRecord = attendance.find(a => a.id === child.id);
    setCurrentStatus(existingRecord?.status as AttendanceStatus || "Presente");
    setIsModalOpen(true);
  };

  const handleSaveAttendance = () => {
    if (selectedChild) {
      const now = new Date();
      const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      const existingRecordIndex = attendance.findIndex(a => a.id === selectedChild.id);
      
      if (existingRecordIndex > -1) {
        const updatedAttendance = [...attendance];
        updatedAttendance[existingRecordIndex] = { ...updatedAttendance[existingRecordIndex], status: currentStatus, time: currentStatus !== 'Ausente' ? time : null };
        setAttendance(updatedAttendance);
      } else {
        setAttendance([
          ...attendance,
          { id: selectedChild.id, name: selectedChild.name, status: currentStatus, time: currentStatus !== 'Ausente' ? time : null },
        ]);
      }
    }
    setIsModalOpen(false);
    setSelectedChild(null);
  };

  const getChildStatus = (childId: string): AttendanceStatus | "No Registrado" => {
    const record = attendance.find(a => a.id === childId);
    return record ? record.status as AttendanceStatus : "No Registrado";
  };
  
  const filteredChildren = childrenRecords.filter(child =>
    child.name.toLowerCase().includes(filter.toLowerCase()) &&
    (centerFilter === "all" || child.center === centerFilter) &&
    (role === 'admin' || child.center === center)
  );

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex flex-col md:flex-row items-center justify-between mb-4 gap-4">
          <Input 
            placeholder="Buscar por nombre..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full md:max-w-sm bg-background/50"
          />
          {role === 'admin' && (
            <Select value={centerFilter} onValueChange={setCenterFilter}>
              <SelectTrigger className="w-full md:w-[180px] bg-background/50">
                <SelectValue placeholder="Filtrar por centro" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los Centros</SelectItem>
                <SelectItem value="Centro Bahía">Centro Bahía</SelectItem>
                <SelectItem value="Centro Guasmo">Centro Guasmo</SelectItem>
              </SelectContent>
            </Select>
          )}
        </div>
        <div className="border rounded-md overflow-hidden bg-card/50 border-border/20 backdrop-blur-lg">
          <Table>
            <TableHeader>
              <TableRow className="hidden md:table-row hover:bg-transparent">
                <TableHead>Niño/a</TableHead>
                <TableHead>Centro</TableHead>
                <TableHead>Estado de Asistencia</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredChildren.map((child) => {
                const status = getChildStatus(child.id);
                return (
                  <React.Fragment key={child.id}>
                    <TableRow className="md:hidden flex flex-col p-4 space-y-2 border-b border-border/10">
                        <TableCell>
                            <div className="font-medium text-base">{child.name}</div>
                            <div className="text-sm text-muted-foreground">{child.id}</div>
                        </TableCell>
                        <TableCell>
                            <span className="font-semibold md:hidden mr-2">Centro:</span>
                            {child.center}
                        </TableCell>
                        <TableCell>
                            <span className="font-semibold md:hidden mr-2">Estado:</span>
                            <Badge variant={status === "No Registrado" ? "outline" : statusVariantMap[status]}>
                                <div className="flex items-center gap-2">
                                {status !== "No Registrado" && statusIconMap[status]}
                                {status}
                                </div>
                            </Badge>
                        </TableCell>
                        <TableCell className="text-left md:text-right">
                             <Button variant="outline" size="sm" className="w-full bg-background/50" onClick={() => handleTakeAttendance(child)}>
                                {status === "No Registrado" ? "Tomar Asistencia" : "Cambiar"}
                            </Button>
                        </TableCell>
                    </TableRow>
                    <TableRow className="hidden md:table-row hover:bg-white/5">
                    <TableCell>
                      <div className="font-medium">{child.name}</div>
                      <div className="text-sm text-muted-foreground">{child.id}</div>
                    </TableCell>
                    <TableCell>{child.center}</TableCell>
                    <TableCell>
                      <Badge variant={status === "No Registrado" ? "outline" : statusVariantMap[status]}>
                        <div className="flex items-center gap-2">
                           {status !== "No Registrado" && statusIconMap[status]}
                           {status}
                        </div>
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm" className="bg-background/50" onClick={() => handleTakeAttendance(child)}>
                        {status === "No Registrado" ? "Tomar Asistencia" : "Cambiar"}
                      </Button>
                    </TableCell>
                  </TableRow>
                  </React.Fragment>
                );
              })}
            </TableBody>
          </Table>
        </div>

        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogContent className="bg-background/80 backdrop-blur-lg">
                <DialogHeader>
                    <DialogTitle>Registrar Asistencia para {selectedChild?.name}</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <Label>Estado</Label>
                    <RadioGroup value={currentStatus} onValueChange={(value: string) => setCurrentStatus(value as AttendanceStatus)}>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Presente" id="r1" />
                            <Label htmlFor="r1">Presente</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Ausente" id="r2" />
                            <Label htmlFor="r2">Ausente</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Retraso" id="r3" />
                            <Label htmlFor="r3">Retraso</Label>
                        </div>
                    </RadioGroup>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
                    <Button onClick={handleSaveAttendance}>Guardar</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

      </CardContent>
    </Card>
  );
}