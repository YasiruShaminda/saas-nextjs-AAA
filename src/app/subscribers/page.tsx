import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { PlusCircle, MoreHorizontal, Search } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const subscribers = [
  { name: "tony.stark@stark.com", organization: "Stark Industries", profile: "Gold Tier" },
  { name: "bruce.wayne@wayne.com", organization: "Wayne Enterprises", profile: "Platinum Tier" },
  { name: "sarah.connor@cyber.net", organization: "Cyberdyne Systems", profile: "Silver Tier" },
  { name: "harry.potter@hogwarts.ac.uk", organization: "Ollivanders Wand Shop", profile: "Bronze Tier" },
  { name: "gordon.gekko@gekko.com", organization: "Gekko & Co", profile: "Gold Tier" },
];

export default function SubscribersPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tighter font-headline">Subscribers</h1>
          <p className="text-muted-foreground">Add, remove, and manage your subscribers.</p>
        </div>
        <Button>
          <PlusCircle className="mr-2" />
          Add Subscriber
        </Button>
      </div>

      <Card className="bg-card/50 backdrop-blur-lg border-white/10 shadow-lg">
        <CardHeader>
          <CardTitle>Subscriber List</CardTitle>
          <div className="relative pt-2">
            <Search className="absolute w-4 h-4 text-muted-foreground left-3 top-1/2 -translate-y-1/2" />
            <Input placeholder="Search subscribers..." className="pl-10" />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Subscriber</TableHead>
                <TableHead>Organization</TableHead>
                <TableHead>Profile</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {subscribers.map((sub) => (
                <TableRow key={sub.name}>
                  <TableCell className="font-medium">{sub.name}</TableCell>
                  <TableCell>{sub.organization}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{sub.profile}</Badge>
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
                        <DropdownMenuItem>Change Profile</DropdownMenuItem>
                        <DropdownMenuItem>View Sessions</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-400">Disconnect</DropdownMenuItem>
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
