"use client";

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
import { MoreHorizontal, UserPlus, FileEdit, Trash2 } from "lucide-react";
import { childrenRecords } from "@/lib/data";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRole } from "@/hooks/use-role";

const statusVariantMap: { [key: string]: "default" | "outline" } = {
  Activo: "default",
  Inactivo: "outline",
};

export function RegisterClient() {
  const { role, center } = useRole();
  const [records, setRecords] = useState(childrenRecords);
  const [filter, setFilter] = useState("");
  const [centerFilter, setCenterFilter] = useState(role === 'admin' ? "all" : center || "all");

  const filteredRecords = records.filter(
    (record) =>
      (record.name.toLowerCase().includes(filter.toLowerCase()) ||
      record.id.toLowerCase().includes(filter.toLowerCase())) &&
      (centerFilter === "all" || record.center === centerFilter) &&
      (role === 'admin' || record.center === center)
  );

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex flex-col md:flex-row items-center justify-between mb-4 gap-4">
            <Input 
                placeholder="Buscar por nombre o CI..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="max-w-full md:max-w-sm"
            />
            <div className="flex flex-col sm:flex-row items-center gap-2 w-full md:w-auto">
                {role === 'admin' && (
                    <Select value={centerFilter} onValueChange={setCenterFilter} >
                        <SelectTrigger className="w-full sm:w-[180px]">
                            <SelectValue placeholder="Filtrar por centro" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Todos los Centros</SelectItem>
                            <SelectItem value="Centro Bahía">Centro Bahía</SelectItem>
                            <SelectItem value="Centro Guasmo">Centro Guasmo</SelectItem>
                        </SelectContent>
                    </Select>
                )}
                <Button className="w-full sm:w-auto">
                    <UserPlus className="mr-2" />
                    Registrar Niño/a
                </Button>
            </div>
        </div>
        <div className="border rounded-md overflow-x-auto">
            <Table>
            <TableHeader>
                <TableRow>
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
                <TableRow key={record.id}>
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
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Abrir menú</span>
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                        <DropdownMenuItem>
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
                ))}
            </TableBody>
            </Table>
        </div>
      </CardContent>
    </Card>
  );
}
