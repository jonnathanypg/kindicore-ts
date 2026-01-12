"use client";

import React, { useState } from "react";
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
        <div className="border rounded-md overflow-hidden bg-card/50 border-border/20 backdrop-blur-lg">
          <Table>
            <TableHeader>
              <TableRow className="hidden md:table-row hover:bg-transparent">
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
                <React.Fragment key={item.childId + item.area}>
                  <TableRow className="md:hidden flex flex-col p-4 space-y-2 border-b border-border/10">
                    <TableCell className="font-medium text-base">{item.childName}</TableCell>
                    <TableCell><span className="font-semibold md:hidden mr-2">Centro:</span>{getCenterForChild(item.childId)}</TableCell>
                    <TableCell><span className="font-semibold md:hidden mr-2">Fecha:</span>{item.date}</TableCell>
                    <TableCell><span className="font-semibold md:hidden mr-2">Área:</span>{item.area}</TableCell>
                    <TableCell>
                      <span className="font-semibold md:hidden mr-2">Resultado:</span>
                      <Badge variant={resultVariantMap[item.result] || 'secondary'}>
                          {item.result}
                      </Badge>
                    </TableCell>
                    <TableCell><span className="font-semibold md:hidden mr-2">Profesional:</span>{item.professional}</TableCell>
                  </TableRow>
                  <TableRow className="hidden md:table-row hover:bg-white/5">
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
                </React.Fragment>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}