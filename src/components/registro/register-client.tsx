"use client";

import React, { useState } from "react";
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, UserPlus, FileEdit, Trash2 } from "lucide-react";
import { childrenRecords as initialChildrenRecords, type ChildRecord } from "@/lib/data";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRole } from "@/hooks/use-role";
import { ChildRecordForm, formSchema, type ChildRecordFormValues } from "./child-record-form";

const statusVariantMap: { [key: string]: "default" | "outline" } = {
  Activo: "default",
  Inactivo: "outline",
};

export function RegisterClient() {
  const { role, center } = useRole();
  const [records, setRecords] = useState<ChildRecord[]>(initialChildrenRecords);
  const [filter, setFilter] = useState("");
  const [centerFilter, setCenterFilter] = useState(role === 'admin' ? "all" : center || "all");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const form = useForm<ChildRecordFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      id: '',
      name: '',
      age: '',
      center: 'Centro Bahía',
      status: 'Activo',
    },
  });

  const handleOpenForm = (record: ChildRecord | null = null) => {
    if (record) {
      setIsEditing(true);
      form.reset(record);
    } else {
      setIsEditing(false);
      form.reset({
        id: `CI-${Math.floor(100000 + Math.random() * 900000)}`,
        name: '',
        age: '',
        center: role === 'admin' ? 'Centro Bahía' : center || 'Centro Bahía',
        status: 'Activo'
      });
    }
    setIsFormOpen(true);
  };

  const handleSaveRecord = (data: ChildRecordFormValues) => {
    const recordWithDate = {
        ...data,
        lastCheck: new Date().toISOString().split('T')[0]
    };

    if (isEditing) {
      // Update existing record
      setRecords(records.map(r => r.id === recordWithDate.id ? recordWithDate : r));
    } else {
      // Add new record
      setRecords([recordWithDate, ...records]);
    }
    setIsFormOpen(false);
  };

  const filteredRecords = records.filter(
    (record) =>
      (record.name.toLowerCase().includes(filter.toLowerCase()) ||
      record.id.toLowerCase().includes(filter.toLowerCase())) &&
      (centerFilter === "all" || record.center === centerFilter) &&
      (role === 'admin' || record.center === center)
  );

  return (
    <>
    <Card>
      <CardContent className="pt-6">
        <div className="flex flex-col md:flex-row items-center justify-between mb-4 gap-4">
            <Input 
                placeholder="Buscar por nombre o CI..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full md:max-w-sm bg-background/50"
            />
            <div className="flex flex-col sm:flex-row items-center gap-2 w-full md:w-auto">
                {role === 'admin' && (
                    <Select value={centerFilter} onValueChange={setCenterFilter} >
                        <SelectTrigger className="w-full sm:w-[180px] bg-background/50">
                            <SelectValue placeholder="Filtrar por centro" />
                        </SelectTrigger>
                        <SelectContent className="bg-background/80 backdrop-blur-lg border-border/30">
                            <SelectItem value="all">Todos los Centros</SelectItem>
                            <SelectItem value="Centro Bahía">Centro Bahía</SelectItem>
                            <SelectItem value="Centro Guasmo">Centro Guasmo</SelectItem>
                        </SelectContent>
                    </Select>
                )}
                <Button className="w-full sm:w-auto" onClick={() => handleOpenForm()}>
                    <UserPlus className="mr-2" />
                    Registrar Niño/a
                </Button>
            </div>
        </div>
        <div className="border rounded-md overflow-hidden bg-card/50 border-border/20 backdrop-blur-lg">
            <Table>
            <TableHeader>
                <TableRow className="hidden md:table-row hover:bg-transparent">
                <TableHead>Cédula Identidad</TableHead>
                <TableHead>Nombre Completo</TableHead>
                <TableHead>Edad</TableHead>
                <TableHead>Centro</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {filteredRecords.map((record) => (
                <React.Fragment key={record.id}>
                    <TableRow className="md:hidden flex flex-col p-4 space-y-2 border-b border-border/10">
                        <TableCell>
                            <div className="font-medium text-base">{record.name}</div>
                            <div className="text-sm text-muted-foreground">{record.id}</div>
                        </TableCell>
                        <TableCell><span className="font-semibold md:hidden mr-2">Edad:</span>{record.age}</TableCell>
                        <TableCell><span className="font-semibold md:hidden mr-2">Centro:</span>{record.center}</TableCell>
                        <TableCell>
                            <span className="font-semibold md:hidden mr-2">Estado:</span>
                            <Badge variant={statusVariantMap[record.status]}>
                                {record.status}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-left md:text-right">
                             <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="w-full md:w-auto mt-2 bg-background/50">
                                    <MoreHorizontal className="mr-2 h-4 w-4" />
                                    Acciones
                                </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="bg-background/80 backdrop-blur-lg border-border/30">
                                <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                                <DropdownMenuItem onClick={() => handleOpenForm(record)}>
                                    <FileEdit className="mr-2 h-4 w-4" />
                                    Editar Ficha
                                </DropdownMenuItem>
                                <DropdownMenuItem>Ver Historial</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-destructive">
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Eliminar Registro
                                </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </TableCell>
                    </TableRow>
                    <TableRow className="hidden md:table-row hover:bg-white/5">
                        <TableCell className="font-medium">{record.id}</TableCell>
                        <TableCell>{record.name}</TableCell>
                        <TableCell>{record.age}</TableCell>
                        <TableCell>{record.center}</TableCell>
                        <TableCell>
                            <Badge variant={statusVariantMap[record.status]}>
                                {record.status}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-white/10">
                                <span className="sr-only">Abrir menú</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="bg-background/80 backdrop-blur-lg border-border/30">
                            <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => handleOpenForm(record)}>
                                <FileEdit className="mr-2 h-4 w-4" />
                                Editar Ficha
                            </DropdownMenuItem>
                            <DropdownMenuItem>Ver Historial</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Eliminar Registro
                            </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        </TableCell>
                    </TableRow>
                </React.Fragment>
                ))}
            </TableBody>
            </Table>
        </div>
      </CardContent>
    </Card>
     <FormProvider {...form}>
        <ChildRecordForm
            isOpen={isFormOpen}
            onOpenChange={setIsFormOpen}
            onSubmit={handleSaveRecord}
            isEditing={isEditing}
        />
     </FormProvider>
    </>
  );
}
