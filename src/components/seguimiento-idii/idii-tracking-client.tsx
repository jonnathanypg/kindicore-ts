
"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { idiiRecords, childrenRecords } from "@/lib/data";
import { Badge } from "../ui/badge";
import { useRole } from "@/hooks/use-role";

const resultVariantMap: { [key: string]: "default" | "secondary" | "outline" } = {
  "Avanzado": "default",
  "Esperado": "secondary",
  "En desarrollo": "outline",
};

export function IdiiTrackingClient() {
  const { role, center } = useRole();

  const getCenterForChild = (childId: string) => {
    const child = childrenRecords.find(c => c.id === childId);
    return child ? child.center : "N/A";
  }

  const filteredRecords = idiiRecords.filter(record => {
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
                <TableHead>Área Evaluada</TableHead>
                <TableHead>Resultado</TableHead>
                <TableHead>Profesional</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRecords.map((item) => (
                <TableRow key={item.childId + item.area}>
                  <TableCell className="font-medium">{item.childName}</TableCell>
                  <TableCell>{getCenterForChild(item.childId)}</TableCell>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>{item.area}</TableCell>
                  <TableCell>
                    <Badge variant={resultVariantMap[item.result] || 'secondary'}>
                        {item.result}
                    </Badge>
                  </TableCell>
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
