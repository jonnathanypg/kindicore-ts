
"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { healthRecords, childrenRecords } from "@/lib/data";
import { Badge } from "../ui/badge";
import { useRole } from "@/hooks/use-role";

export function HealthClient() {
  const { role, center } = useRole();

  const getCenterForChild = (childId: string) => {
    const child = childrenRecords.find(c => c.id === childId);
    return child ? child.center : "N/A";
  }

  const filteredRecords = healthRecords.filter(record => {
    const recordCenter = getCenterForChild(record.childId);
    return role === 'admin' || recordCenter === center;
  });

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="border rounded-md overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Niño/a</TableHead>
                <TableHead>Centro</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead>Tipo de Control</TableHead>
                <TableHead>Resultado</TableHead>
                <TableHead>Profesional</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRecords.map((item) => (
                <TableRow key={item.childId + item.date}>
                  <TableCell className="font-medium">{item.childName}</TableCell>
                  <TableCell>{getCenterForChild(item.childId)}</TableCell>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>{item.type}</TableCell>
                  <TableCell>{item.result}</TableCell>
                  <TableCell>{item.professional}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
