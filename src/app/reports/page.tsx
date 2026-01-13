import { PageTitle } from '@/components/page-title';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DatePickerWithRange } from '@/components/ui/date-picker-range';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Download } from 'lucide-react';
import { SalesChart } from '@/components/charts/sales-chart';
import { ConversationsPieChart } from '@/components/charts/conversations-pie-chart';

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <PageTitle title="Reportes" />
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Exportar
        </Button>
      </div>

      <Card>
        <CardHeader>
            <CardTitle className="font-headline">Filtros de Reporte</CardTitle>
            <CardDescription>Selecciona los parámetros para generar tu reporte.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-4">
            <DatePickerWithRange />
            <Select defaultValue="all-teams">
                <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Equipo" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all-teams">Todos los equipos</SelectItem>
                    <SelectItem value="alpha">Equipo Alpha</SelectItem>
                    <SelectItem value="bravo">Equipo Bravo</SelectItem>
                </SelectContent>
            </Select>
            <Select defaultValue="all-advisors">
                <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Asesor" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all-advisors">Todos los asesores</SelectItem>
                    <SelectItem value="adv-1">Carlos Vega</SelectItem>
                    <SelectItem value="adv-2">Ana Gómez</SelectItem>
                    <SelectItem value="adv-3">Pedro Salas</SelectItem>
                    <SelectItem value="adv-4">Laura Torres</SelectItem>
                </SelectContent>
            </Select>
            <Button>Generar Reporte</Button>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle className="font-headline">Ventas por Mes</CardTitle>
            <CardDescription>Reporte de ventas generadas en el período seleccionado.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <SalesChart />
          </CardContent>
        </Card>
        <div className="lg:col-span-3">
            <ConversationsPieChart />
        </div>
      </div>
    </div>
  );
}
// You would need to create a DatePickerWithRange component.
// For this demo, we'll create a placeholder for it.
