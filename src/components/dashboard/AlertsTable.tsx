import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';

const alerts = [
  {
    id: 'EVT001',
    description: 'Failed login attempt from IP 192.168.1.100',
    severity: 'Medium',
    timestamp: '2m ago',
  },
  {
    id: 'EVT002',
    description: 'RADIUS server restart detected',
    severity: 'Low',
    timestamp: '15m ago',
  },
  {
    id: 'EVT003',
    description: 'High number of failed authentications',
    severity: 'High',
    timestamp: '45m ago',
  },
    {
    id: 'EVT004',
    description: 'New device connected from untrusted network',
    severity: 'Medium',
    timestamp: '1h ago',
  },
  {
    id: 'EVT005',
    description: 'Configuration change applied successfully',
    severity: 'Low',
    timestamp: '2h ago',
  }
];

const severityVariant: { [key: string]: 'default' | 'secondary' | 'destructive' } = {
  Low: 'secondary',
  Medium: 'default',
  High: 'destructive',
};


export function AlertsTable() {
    return (
        <Card className="glass-card h-full">
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Recent Security Events</CardTitle>
                    <CardDescription>Critical alerts and system notifications.</CardDescription>
                </div>
                 <Button variant="ghost" size="sm">View all <ArrowRight className="ml-2 size-4" /></Button>
            </CardHeader>
            <CardContent className="p-0">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Description</TableHead>
                            <TableHead>Severity</TableHead>
                            <TableHead className="text-right">Time</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {alerts.map((alert) => (
                            <TableRow key={alert.id}>
                                <TableCell className="font-medium">{alert.description}</TableCell>
                                <TableCell>
                                    <Badge variant={severityVariant[alert.severity]}>{alert.severity}</Badge>
                                </TableCell>
                                <TableCell className="text-right text-muted-foreground">{alert.timestamp}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
