"use client"

import React, { useState } from "react";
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
        <div className="border rounded-md overflow-hidden bg-card/50 border-border/20 backdrop-blur-lg">
          <Table>
            <TableHeader>
              <TableRow className="hidden md:table-row hover:bg-transparent">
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
                <React.Fragment key={item.familyId}>
                  <TableRow className="md:hidden flex flex-col p-4 space-y-2 border-b border-border/10">
                    <TableCell className="font-medium text-base">{item.familyName}</TableCell>
                    <TableCell><span className="font-semibold md:hidden mr-2">Centro:</span>{getCenterForFamily(item.familyName)}</TableCell>
                    <TableCell><span className="font-semibold md:hidden mr-2">Fecha:</span>{item.date}</TableCell>
                    <TableCell><span className="font-semibold md:hidden mr-2">Tipo:</span>{item.type}</TableCell>
                    <TableCell><span className="font-semibold md:hidden mr-2">Motivo:</span>{item.reason}</TableCell>
                    <TableCell><span className="font-semibold md:hidden mr-2">Profesional:</span>{item.professional}</TableCell>
                  </TableRow>
                  <TableRow className="hidden md:table-row hover:bg-white/5">
                    <TableCell className="font-medium">{item.familyName}</TableCell>
                    <TableCell>{getCenterForFamily(item.familyName)}</TableCell>
                    <TableCell>{item.date}</TableCell>
                    <TableCell>{item.type}</TableCell>
                    <TableCell>{item.reason}</TableCell>
                    <TableCell>{item.professional}</TableCell>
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