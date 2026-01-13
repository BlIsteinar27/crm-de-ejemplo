import { PageTitle } from '@/components/page-title';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle } from 'lucide-react';
import { RiskDetectionForm } from './risk-detection-form';

const riskyConversations = [
  {
    id: 'conv-001',
    advisor: 'Carlos Vega',
    client: 'Luis Torres',
    riskLevel: 'Alto',
    reason: 'Desviación del manual de precios.',
    variant: 'destructive',
  },
  {
    id: 'conv-002',
    advisor: 'Ana Gómez',
    client: 'Sofia Reyes',
    riskLevel: 'Medio',
    reason: 'Promesa de servicio no estándar.',
    variant: 'secondary',
  },
  {
    id: 'conv-003',
    advisor: 'Pedro Salas',
    client: 'Mariana Cruz',
    riskLevel: 'Bajo',
    reason: 'Múltiples objeciones sin resolver.',
    variant: 'outline',
  },
];

const salesManualSample = `
Proceso de Venta:
1. Contacto inicial y calificación.
2. Envío de propuesta con precios estándar. No ofrecer descuentos sin aprobación de supervisor.
3. Seguimiento a las 24h.
4. Cierre y pago.
Buenas prácticas: Mantener un tono profesional.
`;

export default function RiskRoutesPage() {
  return (
    <div className="space-y-8">
      <PageTitle title="Rutas de Riesgo" />
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <AlertTriangle className="text-destructive" />
            Conversaciones con Riesgo Comercial
          </CardTitle>
          <CardDescription>
            Conversaciones identificadas por la IA que se desvían de las buenas prácticas o podrían generar problemas comerciales.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Asesor</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Nivel de Riesgo</TableHead>
                <TableHead>Motivo Principal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {riskyConversations.map((conv) => (
                <TableRow key={conv.id}>
                  <TableCell className='font-medium'>{conv.advisor}</TableCell>
                  <TableCell>{conv.client}</TableCell>
                  <TableCell>
                    <Badge variant={conv.variant as any}>{conv.riskLevel}</Badge>
                  </TableCell>
                  <TableCell className='text-muted-foreground'>{conv.reason}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <RiskDetectionForm salesManualSample={salesManualSample.trim()} />
    </div>
  );
}
