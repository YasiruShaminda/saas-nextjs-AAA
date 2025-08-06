import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const organizations = [
  { name: "Stark Industries", subscribers: 2543, status: "Active" },
  { name: "Wayne Enterprises", subscribers: 1892, status: "Active" },
  { name: "Cyberdyne Systems", subscribers: 741, status: "Inactive" },
  { name: "Ollivanders Wand Shop", subscribers: 56, status: "Active" },
  { name: "Gekko & Co", subscribers: 890, status: "On-hold" },
];

export default function OrganizationsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tighter font-headline">Organizations</h1>
          <p className="text-muted-foreground">Manage your customer organizations.</p>
        </div>
        <Button>
          <PlusCircle className="mr-2" />
          Add Organization
        </Button>
      </div>

      <Card className="bg-card/50 backdrop-blur-lg border-white/10 shadow-lg">
        <CardHeader>
          <CardTitle>Organization List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="text-right">Subscribers</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {organizations.map((org) => (
                <TableRow key={org.name}>
                  <TableCell className="font-medium">{org.name}</TableCell>
                  <TableCell className="text-right">{org.subscribers.toLocaleString()}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant={org.status === 'Active' ? 'default' : 'secondary'} className={
                      org.status === 'Active' ? 'bg-green-500/20 text-green-400 border-green-500/20' : 
                      org.status === 'Inactive' ? 'bg-red-500/20 text-red-400 border-red-500/20' : 
                      'bg-yellow-500/20 text-yellow-400 border-yellow-500/20'
                    }>{org.status}</Badge>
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
                          <DropdownMenuItem>View Subscribers</DropdownMenuItem>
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
