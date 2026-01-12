
"use client";

import { useState } from "react";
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
        <div className="border rounded-md overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Tarea</TableHead>
                <TableHead>Centro</TableHead>
                <TableHead>Asignado a</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTasks.map((item) => (
                <TableRow key={item.id}>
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
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
