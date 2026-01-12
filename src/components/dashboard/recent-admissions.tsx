"use client";

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { recentAdmissions } from "@/lib/data"
import { useRole } from "@/hooks/use-role";
import React from "react";

const statusVariantMap: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
    APROBADO: "default",
    LISTA_ESPERA: "secondary",
    VALIDANDO: "outline",
    POSTULADO: "outline",
    RECHAZADO: "destructive",
};

export function RecentAdmissions() {
  const { role, center } = useRole();

  const filteredAdmissions = role === 'admin' 
    ? recentAdmissions.slice(0, 6)
    : recentAdmissions.filter(admission => admission.center === center).slice(0, 6);

  return (
    <Card className="lg:col-span-4">
      <CardHeader>
        <CardTitle>Postulaciones Recientes</CardTitle>
        <CardDescription>
          Seguimiento del estado de las últimas postulaciones {role === 'admin' ? 'generales' : `en ${center}`}.
        </CardDescription>
      </CardHeader>
      <CardContent>
      <div className="overflow-x-auto">
        <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Niño/a</TableHead>
                {role === 'admin' && <TableHead className="hidden sm:table-cell">Centro</TableHead>}
                <TableHead className="hidden sm:table-cell">Estado</TableHead>
                <TableHead className="text-right">Fecha</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAdmissions.map((admission) => (
                <TableRow key={admission.id}>
                  <TableCell>
                    <div className="font-medium">{admission.childName}</div>
                    <div className="text-sm text-muted-foreground sm:hidden">
                        {admission.center} - {' '}
                        <Badge variant={statusVariantMap[admission.status] || 'secondary'} className="text-xs">
                          {admission.status.replace("_", " ")}
                        </Badge>
                    </div>
                    <div className="hidden text-sm text-muted-foreground md:inline">
                      {admission.id}
                    </div>
                  </TableCell>
                  {role === 'admin' && <TableCell className="hidden sm:table-cell">{admission.center}</TableCell>}
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant={statusVariantMap[admission.status] || 'secondary'}>
                      {admission.status.replace("_", " ")}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{admission.entryDate}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}