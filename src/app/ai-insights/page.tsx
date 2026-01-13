import { PageTitle } from '@/components/page-title';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Bot, CheckCircle, Percent, TrendingUp } from 'lucide-react';

const evaluations = [
    { conversationId: 'conv-101', advisor: 'Carlos Vega', qualityScore: 92, status: 'Completo' },
    { conversationId: 'conv-102', advisor: 'Ana Gómez', qualityScore: 88, status: 'Completo' },
    { conversationId: 'conv-103', advisor: 'Pedro Salas', qualityScore: 95, status: 'Completo' },
    { conversationId: 'conv-104', advisor: 'Laura Torres', qualityScore: 0, status: 'Pendiente' },
];

export default function AiInsightsPage() {
  return (
    <div className="space-y-8">
      <PageTitle title="Inteligencia Artificial" />

        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <Bot className="text-accent"/>
                    Estado del Análisis de Conversaciones
                </CardTitle>
                <CardDescription>75% de las conversaciones de hoy han sido analizadas.</CardDescription>
            </CardHeader>
            <CardContent>
                <Progress value={75} className="w-full" />
            </CardContent>
        </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Puntuación de Calidad Promedio</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">91.7%</div>
                <p className="text-xs text-muted-foreground">+2.5% vs la semana pasada</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Cumplimiento de Manual</CardTitle>
                <Percent className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">98%</div>
                <p className="text-xs text-muted-foreground">Todos los asesores por encima del 95%</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Oportunidades de Venta Cruzada</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">42</div>
                <p className="text-xs text-muted-foreground">Identificadas esta semana</p>
            </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
            <CardTitle className="font-headline">Resumen de Evaluaciones Recientes</CardTitle>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Conversación ID</TableHead>
                        <TableHead>Asesor</TableHead>
                        <TableHead className="text-right">Puntuación de Calidad</TableHead>
                        <TableHead className="text-center">Estado</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {evaluations.map((evalItem) => (
                        <TableRow key={evalItem.conversationId}>
                            <TableCell className="font-mono">{evalItem.conversationId}</TableCell>
                            <TableCell>{evalItem.advisor}</TableCell>
                            <TableCell className="text-right font-medium">{evalItem.qualityScore > 0 ? `${evalItem.qualityScore}%` : 'N/A'}</TableCell>
                            <TableCell className="text-center text-muted-foreground">{evalItem.status}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>

    </div>
  );
}
