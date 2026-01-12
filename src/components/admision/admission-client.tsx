"use client";

import React from 'react';
import { useState } from "react";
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
import { MoreHorizontal, UserPlus, Check, X } from "lucide-react";
import { recentAdmissions } from "@/lib/data";
import { Input } from "../ui/input";
import { useRole } from "@/hooks/use-role";

const statusVariantMap: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
  APROBADO: "default",
  LISTA_ESPERA: "secondary",
  VALIDANDO: "outline",
  POSTULADO: "outline",
  RECHAZADO: "destructive",
};

export function AdmissionClient() {
  const { role, center } = useRole();
  const [admissions, setAdmissions] = useState(recentAdmissions);
  const [filter, setFilter] = useState("");

  const handleStatusChange = (id: string, newStatus: string) => {
    setAdmissions(
      admissions.map((adm) =>
        adm.id === id ? { ...adm, status: newStatus } : adm
      )
    );
  };
  
  const filteredAdmissions = admissions.filter(
    (admission) =>
      (admission.childName.toLowerCase().includes(filter.toLowerCase()) ||
      admission.id.toLowerCase().includes(filter.toLowerCase())) &&
      (role === 'admin' || admission.center === center)
  );

  return (
    <Card className="bg-card/20 backdrop-blur-xl border-border/20 shadow-lg">
      <CardContent className="pt-6">
        <div className="flex flex-col md:flex-row items-center justify-between mb-4 gap-4">
            <Input 
                placeholder="Buscar por nombre o ID..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="max-w-full md:max-w-sm bg-background/50"
            />
            <Button className="w-full md:w-auto">
                <UserPlus className="mr-2" />
                Nueva Postulación
            </Button>
        </div>
        <div className="border rounded-md overflow-hidden bg-background/10 border-border/20">
            <div className="overflow-x-auto">
                <Table>
                <TableHeader>
                    <TableRow className="hidden md:table-row hover:bg-transparent">
                    <TableHead>Niño/a</TableHead>
                    <TableHead>Centro</TableHead>
                    <TableHead>Fecha Postulación</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredAdmissions.map((admission) => (
                    <React.Fragment key={admission.id}>
                        <TableRow className="md:hidden flex flex-col p-4 space-y-2 border-b border-border/10">
                            <TableCell>
                                <div className="font-medium text-base">{admission.childName}</div>
                                <div className="text-sm text-muted-foreground">{admission.id}</div>
                            </TableCell>
                            <TableCell>
                                <span className="font-semibold text-muted-foreground md:hidden mr-2">Centro:</span>
                                {admission.center}
                            </TableCell>
                            <TableCell>
                                <span className="font-semibold text-muted-foreground md:hidden mr-2">Fecha:</span>
                                {admission.entryDate}
                            </TableCell>
                            <TableCell>
                                <span className="font-semibold text-muted-foreground md:hidden mr-2">Estado:</span>
                                <Badge variant={statusVariantMap[admission.status] || 'secondary'}>
                                    {admission.status.replace("_", " ")}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-left md:text-right pt-2">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className="w-full md:w-auto mt-2 bg-background/50">
                                        <MoreHorizontal className="mr-2 h-4 w-4" />
                                        Acciones
                                    </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="bg-background/80 backdrop-blur-lg border-border/30">
                                    <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                                    <DropdownMenuItem onClick={() => handleStatusChange(admission.id, "APROBADO")}>
                                        <Check className="mr-2 h-4 w-4" />
                                        Aprobar
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleStatusChange(admission.id, "LISTA_ESPERA")}>
                                        <MoreHorizontal className="mr-2 h-4 w-4" />
                                        Poner en Lista de Espera
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleStatusChange(admission.id, "RECHAZADO")}>
                                        <X className="mr-2 h-4 w-4 text-destructive" />
                                        <span className="text-destructive">Rechazar</span>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem>Ver Ficha Completa</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                        <TableRow className="hidden md:table-row hover:bg-white/5">
                        <TableCell>
                        <div className="font-medium">{admission.childName}</div>
                        <div className="text-sm text-muted-foreground">
                            {admission.id}
                        </div>
                        </TableCell>
                        <TableCell>{admission.center}</TableCell>
                        <TableCell>{admission.entryDate}</TableCell>
                        <TableCell>
                        <Badge variant={statusVariantMap[admission.status] || 'secondary'}>
                            {admission.status.replace("_", " ")}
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
                            <DropdownMenuItem onClick={() => handleStatusChange(admission.id, "APROBADO")}>
                                <Check className="mr-2 h-4 w-4" />
                                Aprobar
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleStatusChange(admission.id, "LISTA_ESPERA")}>
                                <MoreHorizontal className="mr-2 h-4 w-4" />
                                Poner en Lista de Espera
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleStatusChange(admission.id, "RECHAZADO")}>
                                <X className="mr-2 h-4 w-4 text-destructive" />
                                <span className="text-destructive">Rechazar</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>Ver Ficha Completa</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        </TableCell>
                    </TableRow>
                    </React.Fragment>
                    ))}
                </TableBody>
                </Table>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
