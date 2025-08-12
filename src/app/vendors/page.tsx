'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Cisco, Ruckus, Actiontec } from '@/components/icons/vendors';

const vendors = [
    { id: 'cisco', name: 'Cisco', icon: <Cisco className="w-6 h-6" /> },
    { id: 'ruckus', name: 'Ruckus', icon: <Ruckus className="w-6 h-6" /> },
    { id: 'actiontec', name: 'Actiontec', icon: <Actiontec className="w-6 h-6" /> },
];

export default function VendorsPage() {
    const [selectedVendor, setSelectedVendor] = useState('cisco');
    
    return (
        <div className="mx-auto max-w-2xl">
            <Card className="glass-card">
                <CardHeader>
                    <CardTitle>Vendor Profile Editor</CardTitle>
                    <CardDescription>Configure vendor-specific RADIUS attributes and settings.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="vendor">Select Vendor</Label>
                        <Select value={selectedVendor} onValueChange={setSelectedVendor}>
                            <SelectTrigger id="vendor" className="w-full">
                                <SelectValue placeholder="Select a vendor..." />
                            </SelectTrigger>
                            <SelectContent>
                                {vendors.map(vendor => (
                                    <SelectItem key={vendor.id} value={vendor.id}>
                                        <div className="flex items-center gap-2">
                                            {vendor.icon}
                                            <span>{vendor.name}</span>
                                        </div>
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-4 rounded-lg border p-4">
                        <h3 className="font-semibold font-headline">Cisco Profile Settings</h3>
                         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="vlan-id">VLAN ID Attribute</Label>
                                <Input id="vlan-id" defaultValue="Tunnel-Private-Group-ID" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="acl-name">ACL Name Attribute</Label>
                                <Input id="acl-name" defaultValue="cisco-avpair" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="session-timeout">Session Timeout (s)</Label>
                                <Input id="session-timeout" type="number" defaultValue="3600" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="idle-timeout">Idle Timeout (s)</Label>
                                <Input id="idle-timeout" type="number" defaultValue="600" />
                            </div>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="flex justify-end gap-2">
                    <Button variant="outline">Reset to Defaults</Button>
                    <Button>Save Profile</Button>
                </CardFooter>
            </Card>
        </div>
    );
}
