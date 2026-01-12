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

const statusVariantMap: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
    APROBADO: "default",
    LISTA_ESPERA: "secondary",
    VALIDANDO: "outline",
    POSTULADO: "outline",
    RECHAZADO: "destructive",
};

export function RecentAdmissions() {
  return (
    <Card className="lg:col-span-4">
      <CardHeader>
        <CardTitle>Postulaciones Recientes</CardTitle>
        <CardDescription>
          Seguimiento del estado de las últimas 6 postulaciones.
        </CardDescription>
      </CardHeader>
      <CardContent>
      <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Niño/a</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Fecha Postulación</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentAdmissions.map((admission) => (
              <TableRow key={admission.id}>
                <TableCell>
                  <div className="font-medium">{admission.childName}</div>
                  <div className="hidden text-sm text-muted-foreground md:inline">
                    {admission.id}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={statusVariantMap[admission.status] || 'secondary'}>
                    {admission.status.replace("_", " ")}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">{admission.entryDate}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
