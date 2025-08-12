
'use client';

import { useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


type Client = {
    id: string;
    name: string;
    ipAddress: string;
    workflow: string;
    messageAuthenticator: boolean;
    lastSeen: string;
};

const sampleClients: Client[] = [
    { id: 'cl_1', name: 'Cisco AP 1', ipAddress: '192.168.1.10', workflow: 'Default', messageAuthenticator: true, lastSeen: '5m ago' },
    { id: 'cl_2', name: 'Ruckus AP 2', ipAddress: '192.168.1.12', workflow: 'Guest-Wifi', messageAuthenticator: true, lastSeen: '1h ago' },
    { id: 'cl_3', name: 'VPN Concentrator', ipAddress: '10.10.0.1', workflow: 'VPN-Users', messageAuthenticator: false, lastSeen: '15m ago' },
    { id: 'cl_4', name: 'Test Device', ipAddress: '172.16.0.100', workflow: 'Default', messageAuthenticator: true, lastSeen: '3d ago' },
];

export default function ClientsPage() {
    const [clients, setClients] = useState(sampleClients);
    const [open, setOpen] = useState(false);

    return (
        <div className="mx-auto max-w-6xl space-y-8">
            <Card className="glass-card">
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Client Management</CardTitle>
                        <CardDescription>Add, edit, and manage your RADIUS clients.</CardDescription>
                    </div>
                    <Dialog open={open} onOpenChange={setOpen}>
                        <DialogTrigger asChild>
                            <Button>
                                <PlusCircle className="mr-2" />
                                Add Client
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                             <DialogHeader>
                                <DialogTitle>Add New Client</DialogTitle>
                                <DialogDescription>
                                    Configure a new client to authenticate against this server.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="name" className="text-right">Name</Label>
                                    <Input id="name" placeholder="e.g. Branch-Office-AP" className="col-span-3" />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="ip" className="text-right">IP Address</Label>
                                    <Input id="ip" placeholder="192.168.1.1" className="col-span-3" />
                                </div>
                                 <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="secret" className="text-right">Shared Secret</Label>
                                    <Input id="secret" type="password" placeholder="Super secret value" className="col-span-3" />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="workflow" className="text-right">Workflow</Label>
                                     <Select>
                                        <SelectTrigger className="col-span-3">
                                            <SelectValue placeholder="Select a workflow" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="default">Default</SelectItem>
                                            <SelectItem value="guest">Guest-Wifi</SelectItem>
                                            <SelectItem value="vpn">VPN-Users</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="msg-auth" className="text-right">Message-Authenticator</Label>
                                    <Switch id="msg-auth" defaultChecked={true} />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button type="submit" onClick={() => setOpen(false)}>Save Client</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </CardHeader>
                <CardContent className="p-0">
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>IP Address</TableHead>
                                <TableHead>Workflow</TableHead>
                                <TableHead>Message-Authenticator</TableHead>
                                <TableHead>Last Seen</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {clients.map((client) => (
                                <TableRow key={client.id}>
                                    <TableCell className="font-medium">{client.name}</TableCell>
                                    <TableCell className="font-mono text-muted-foreground">{client.ipAddress}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{client.workflow}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={client.messageAuthenticator ? "default" : "secondary"} className={client.messageAuthenticator ? "bg-green-600/20 text-green-300 border-green-500/30" : ""}>
                                            {client.messageAuthenticator ? 'Enabled' : 'Disabled'}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">{client.lastSeen}</TableCell>
                                    <TableCell className="text-right">
                                         <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon">
                                                    <MoreHorizontal />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem>
                                                    <Pencil className="mr-2 size-4" /> Edit
                                                </DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive">
                                                    <Trash2 className="mr-2 size-4" /> Delete
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                     </Table>
                </CardContent>
                 <CardFooter className="flex justify-between items-center pt-6">
                     <p className="text-sm text-muted-foreground">
                        Showing {clients.length} of {clients.length} clients.
                    </p>
                </CardFooter>
            </Card>
        </div>
    );
}
