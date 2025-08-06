import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, MoreHorizontal, Copy } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const clients = [
  { ip: "203.0.113.1", organization: "Stark Industries", secret: "**********" },
  { ip: "198.51.100.25", organization: "Wayne Enterprises", secret: "**********" },
  { ip: "192.0.2.5", organization: "Cyberdyne Systems", secret: "**********" },
  { ip: "203.0.113.15", organization: "Gekko & Co", secret: "**********" },
];

export default function ClientsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tighter font-headline">Radius Clients</h1>
          <p className="text-muted-foreground">Configure and manage Radius clients (NAS).</p>
        </div>
        <Button>
          <PlusCircle className="mr-2" />
          Add Client
        </Button>
      </div>

      <Card className="bg-card/50 backdrop-blur-lg border-white/10 shadow-lg">
        <CardHeader>
          <CardTitle>Client List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>IP Address / Hostname</TableHead>
                <TableHead>Organization</TableHead>
                <TableHead>Shared Secret</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clients.map((client) => (
                <TableRow key={client.ip}>
                  <TableCell className="font-mono">{client.ip}</TableCell>
                  <TableCell>{client.organization}</TableCell>
                  <TableCell className="font-mono">
                    <div className="flex items-center gap-2">
                      <span>{client.secret}</span>
                      <Button variant="ghost" size="icon" className="w-6 h-6">
                        <Copy className="w-3 h-3"/>
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                     <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem>Edit</DropdownMenuItem>
                          <DropdownMenuItem>View Logs</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-400">Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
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
