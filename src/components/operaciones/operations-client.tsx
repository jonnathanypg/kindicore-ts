"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { operationsTasks } from "@/lib/data";
import { Badge } from "../ui/badge";
import { useRole } from "@/hooks/use-role";

const statusVariantMap: { [key: string]: "default" | "secondary" | "outline" } = {
  "Completado": "default",
  "En Progreso": "secondary",
  "Pendiente": "outline",
};

export function OperationsClient() {
    const { role, center } = useRole();

    const filteredTasks = operationsTasks.filter(task => {
        return role === 'admin' || task.center === center;
    });

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="border rounded-md overflow-hidden bg-card/50 border-border/20 backdrop-blur-lg">
          <Table>
            <TableHeader>
              <TableRow className="hidden md:table-row hover:bg-transparent">
                <TableHead>ID</TableHead>
                <TableHead>Tarea</TableHead>
                <TableHead>Centro</TableHead>
                <TableHead>Asignado a</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTasks.map((item) => (
                <React.Fragment key={item.id}>
                    <TableRow className="md:hidden flex flex-col p-4 space-y-2 border-b border-border/10">
                        <TableCell className="font-mono text-xs"><span className="font-semibold text-sm md:hidden mr-2">ID:</span>{item.id}</TableCell>
                        <TableCell className="font-medium text-base">{item.task}</TableCell>
                        <TableCell><span className="font-semibold md:hidden mr-2">Centro:</span>{item.center}</TableCell>
                        <TableCell><span className="font-semibold md:hidden mr-2">Asignado a:</span>{item.assignedTo}</TableCell>
                        <TableCell>
                            <span className="font-semibold md:hidden mr-2">Estado:</span>
                            <Badge variant={statusVariantMap[item.status] || 'secondary'}>
                                {item.status}
                            </Badge>
                        </TableCell>
                    </TableRow>
                    <TableRow className="hidden md:table-row hover:bg-white/5">
                        <TableCell className="font-mono text-xs">{item.id}</TableCell>
                        <TableCell className="font-medium">{item.task}</TableCell>
                        <TableCell>{item.center}</TableCell>
                        <TableCell>{item.assignedTo}</TableCell>
                        <TableCell>
                            <Badge variant={statusVariantMap[item.status] || 'secondary'}>
                                {item.status}
                            </Badge>
                        </TableCell>
                    </TableRow>
                </React.Fragment>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}