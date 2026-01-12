
"use client"

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { familyInterventions, childrenRecords } from "@/lib/data";
import { Button } from "../ui/button";
import { PlusCircle } from "lucide-react";
import { useRole } from "@/hooks/use-role";

export function FamilyInterventionClient() {
  const { role, center } = useRole();

  const getCenterForFamily = (familyName: string) => {
    const child = childrenRecords.find(c => c.name.includes(familyName));
    return child ? child.center : "N/A";
  }

  const filteredInterventions = familyInterventions.filter(intervention => {
    const interventionCenter = getCenterForFamily(intervention.familyName);
    return role === 'admin' || interventionCenter === center;
  });

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex justify-end mb-4">
            <Button><PlusCircle className="mr-2"/> Nueva Intervención</Button>
        </div>
        <div className="border rounded-md overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Familia</TableHead>
                <TableHead>Centro</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Motivo</TableHead>
                <TableHead>Profesional</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInterventions.map((item) => (
                <TableRow key={item.familyId}>
                  <TableCell className="font-medium">{item.familyName}</TableCell>
                  <TableCell>{getCenterForFamily(item.familyName)}</TableCell>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>{item.type}</TableCell>
                  <TableCell>{item.reason}</TableCell>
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
