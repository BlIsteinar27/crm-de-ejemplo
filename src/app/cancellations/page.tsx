import { PageTitle } from '@/components/page-title';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DatePickerWithRange } from '@/components/ui/date-picker-range';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Download, Search } from 'lucide-react';

const cancellations = [
    { id: 'EMI-001', client: 'Juan Perez', advisor: 'Carlos Vega', date: '2024-06-15', status: 'Anulado', statusVariant: 'destructive' },
    { id: 'EMI-002', client: 'Maria Garcia', advisor: 'Ana Gómez', date: '2024-06-14', status: 'Emitido', statusVariant: 'default' },
    { id: 'EMI-003', client: 'Pedro Rodriguez', advisor: 'Carlos Vega', date: '2024-06-14', status: 'En Proceso', statusVariant: 'secondary' },
    { id: 'EMI-004', client: 'Laura Fernandez', advisor: 'Pedro Salas', date: '2024-06-12', status: 'Anulado', statusVariant: 'destructive' },
    { id: 'EMI-005', client: 'Sofia Lopez', advisor: 'Ana Gómez', date: '2024-06-11', status: 'Emitido', statusVariant: 'default' },
];

export default function CancellationsPage() {
  return (
    <div className="space-y-8">
       <div className="flex items-center justify-between">
            <PageTitle title="Anulables" />
            <Button>
                <Download className="mr-2 h-4 w-4" />
                Exportar
            </Button>
       </div>
       <Card>
            <CardHeader>
                <div className="flex flex-wrap items-center gap-4">
                    <DatePickerWithRange />
                    <Button>
                        <Search className="mr-2 h-4 w-4" />
                        Buscar
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Emisión ID</TableHead>
                            <TableHead>Cliente</TableHead>
                            <TableHead>Asesor</TableHead>
                            <TableHead>Fecha</TableHead>
                            <TableHead>Estado</TableHead>
                            <TableHead></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {cancellations.map((item) => (
                            <TableRow key={item.id}>
                                <TableCell className="font-mono">{item.id}</TableCell>
                                <TableCell>{item.client}</TableCell>
                                <TableCell>{item.advisor}</TableCell>
                                <TableCell>{item.date}</TableCell>
                                <TableCell>
                                    <Badge variant={item.statusVariant as any}>{item.status}</Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="outline" size="sm">Ver Detalles</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
       </Card>
    </div>
  );
}
