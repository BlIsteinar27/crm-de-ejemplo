import { PageTitle } from '@/components/page-title';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { performanceMetrics } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Download, Filter } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function PerformancePage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <PageTitle title="Desempeño de Asesores" />
        <div className="flex items-center gap-2">
            <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Filtros
            </Button>
             <Button>
                <Download className="mr-2 h-4 w-4" />
                Exportar
            </Button>
        </div>
      </div>
      <div className='flex gap-4'>
        <Select defaultValue="all">
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Líder" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los Líderes</SelectItem>
            <SelectItem value="juan-perez">Juan Pérez</SelectItem>
            <SelectItem value="maria-lopez">Maria López</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="all">
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Período" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Este Mes</SelectItem>
            <SelectItem value="last-month">Mes Pasado</SelectItem>
            <SelectItem value="this-quarter">Este Trimestre</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Card>
        <CardContent className="mt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Asesor</TableHead>
                <TableHead>Líder de Equipo</TableHead>
                <TableHead className="text-center">Ventas</TableHead>
                <TableHead className="text-center">Convers. Activas</TableHead>
                <TableHead>Tasa de Conversión</TableHead>
                <TableHead>Tpo. Respuesta Prom.</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {performanceMetrics.map((metric) => (
                <TableRow key={metric.advisorId}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 border">
                        <AvatarImage src={metric.advisorAvatar} alt={metric.advisorName} data-ai-hint="person face" />
                        <AvatarFallback>{metric.advisorName.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{metric.advisorName}</span>
                    </div>
                  </TableCell>
                  <TableCell>{metric.leader}</TableCell>
                  <TableCell className="text-center font-medium">{metric.sales}</TableCell>
                  <TableCell className="text-center">{metric.activeConversations}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                        <Progress value={metric.conversionRate} className="h-2" />
                        <span>{metric.conversionRate}%</span>
                    </div>
                  </TableCell>
                  <TableCell>{metric.avgResponseTime}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
