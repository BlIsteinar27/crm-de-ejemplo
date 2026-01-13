'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Sparkles } from 'lucide-react';
import { suggestManualImprovements, SuggestManualImprovementsOutput } from '@/ai/flows/ai-manual-enhancement-tool';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  salesManualContent: z.string().min(100, "El manual de ventas debe tener al menos 100 caracteres."),
  salesData: z.string().min(50, "Los datos de ventas deben tener al menos 50 caracteres."),
});

type FormValues = z.infer<typeof formSchema>;

export function ManualEnhancementForm({initialManualContent}: {initialManualContent: string}) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SuggestManualImprovementsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      salesManualContent: initialManualContent,
      salesData: "Q1 2024: 150 ventas, Tasa de cierre 22%. Q2 2024: 180 ventas, Tasa de cierre 25%. Leads de 'Paquetes de Lujo' tienen tasa de conversión 8% más baja que el promedio. Tiempo promedio de cierre: 12 días.",
    },
  });

  async function onSubmit(values: FormValues) {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const aiResult = await suggestManualImprovements(values);
      setResult(aiResult);
    } catch (e) {
      setError('Ocurrió un error al contactar la IA. Por favor, inténtalo de nuevo.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
            <Sparkles className="text-accent" />
            Herramienta de Mejora con IA
        </CardTitle>
        <CardDescription>
          Utiliza IA para analizar el manual de ventas y los datos de rendimiento para sugerir mejoras.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="salesManualContent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Contenido del Manual de Ventas</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Pega aquí el contenido completo de tu manual de ventas..."
                      className="min-h-[200px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="salesData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Datos de Ventas (Agregados)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Ej: Q1: 150 ventas, Tasa de cierre 22%. Leads de 'Paquetes de Lujo' tienen baja conversión..."
                      className="min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Proporciona un resumen de los datos de rendimiento de ventas.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analizando...
                </>
              ) : (
                'Sugerir Mejoras'
              )}
            </Button>
          </form>
        </Form>

        {error && <p className="mt-4 text-destructive">{error}</p>}

        {result && (
          <div className="mt-8 space-y-6">
            <Separator />
            <h3 className="text-2xl font-bold font-headline">Resultados del Análisis de IA</h3>
            <div>
              <h4 className="text-lg font-semibold">Mejoras Sugeridas</h4>
              <p className="whitespace-pre-wrap rounded-md bg-muted p-4 mt-2 text-sm text-muted-foreground">{result.suggestedImprovements}</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold">Razonamiento</h4>
              <p className="whitespace-pre-wrap rounded-md bg-muted p-4 mt-2 text-sm text-muted-foreground">{result.reasoning}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
