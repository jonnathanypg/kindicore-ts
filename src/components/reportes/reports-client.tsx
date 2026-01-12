
"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { reports } from "@/lib/data";
import { Download } from "lucide-react";

export function ReportsClient() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {reports.map((report) => (
        <Card key={report.id} className="flex flex-col">
          <CardHeader>
            <div className="flex items-start justify-between">
                <div>
                    <CardTitle className="text-lg">{report.title}</CardTitle>
                    <CardDescription>{report.type} - {report.date}</CardDescription>
                </div>
                <report.icon className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="flex-grow flex items-end">
            <Button className="w-full">
                <Download className="mr-2"/>
                Descargar Reporte
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
