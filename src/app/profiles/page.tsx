
'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, Trash2, Copy, FileText, Wifi, Building, SlidersHorizontal, Search } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';


type Attribute = {
    id: string;
    name: string;
    op: string;
    value: string;
};

type Profile = {
    id: string;
    name: string;
    description: string;
    workflow: string;
    isTemplate?: boolean;
    authEnabled: boolean;
    acctEnabled: boolean;
    checkAttributes: Attribute[];
    replyAttributes: Attribute[];
    vendorAttributes: Attribute[];
    accountingAttributes: Attribute[];
};

const initialProfiles: Profile[] = [
    {
        id: 'tpl-wifi-hotspot',
        name: 'Wi-Fi Hotspot (Auth-Only)',
        description: 'Simple authentication for public Wi-Fi. No accounting.',
        workflow: 'Guest-Wifi',
        isTemplate: true,
        authEnabled: true,
        acctEnabled: false,
        checkAttributes: [{ id: 'a1', name: 'User-Password', op: '==', value: 'some_password' }],
        replyAttributes: [{ id: 'r1', name: 'Session-Timeout', op: ':=', value: '3600' }],
        vendorAttributes: [],
        accountingAttributes: [],
    },
    {
        id: 'tpl-enterprise-aaa',
        name: 'Enterprise AAA',
        description: 'Full AAA profile for corporate networks with accounting.',
        workflow: 'Default',
        isTemplate: true,
        authEnabled: true,
        acctEnabled: true,
        checkAttributes: [],
        replyAttributes: [
            { id: 'r2', name: 'Framed-IP-Address', op: ':=', value: '192.168.10.1' },
            { id: 'r3', name: 'Class', op: ':=', value: 'enterprise-users' },
        ],
        vendorAttributes: [{ id: 'v1', name: 'Cisco-AVPair', op: ':=', value: 'ip:vlan=100' }],
        accountingAttributes: [
            { id: 'acct1', name: 'Acct-Input-Octets', op: ':=', value: '0' },
            { id: 'acct2', name: 'Acct-Output-Octets', op: ':=', value: '0' },
        ]
    }
];

const operators = ['==', '!=', ':=', '+=', '>', '<'];
const workflows = ['Default', 'Guest-Wifi', 'VPN-Users'];

export default function ProfilesPage() {
    const [profiles, setProfiles] = useState<Profile[]>(initialProfiles);
    const [selectedProfile, setSelectedProfile] = useState<Profile>(initialProfiles[0]);

    const handleSelectProfile = (profileId: string) => {
        const profile = profiles.find(p => p.id === profileId);
        if (profile) {
            setSelectedProfile(profile);
        }
    };

    const duplicateProfile = () => {
        const newId = `custom-${Date.now()}`;
        const newProfile: Profile = {
            ...selectedProfile,
            id: newId,
            name: `${selectedProfile.name} (Copy)`,
            isTemplate: false,
        };
        setProfiles(prev => [...prev, newProfile]);
        setSelectedProfile(newProfile);
    };

    const addNewProfile = () => {
        const newId = `custom-${Date.now()}`;
        const newProfile: Profile = {
            id: newId,
            name: 'New Custom Profile',
            description: 'A new empty profile.',
            workflow: 'Default',
            isTemplate: false,
            authEnabled: true,
            acctEnabled: false,
            checkAttributes: [],
            replyAttributes: [],
            vendorAttributes: [],
            accountingAttributes: [],
        };
        setProfiles(prev => [...prev, newProfile]);
        setSelectedProfile(newProfile);
    };

    const deleteProfile = (profileId: string) => {
        setProfiles(prev => {
            const newProfiles = prev.filter(p => p.id !== profileId);
            if (selectedProfile.id === profileId) {
                // If the deleted profile was selected, select the first one in the list or a default.
                setSelectedProfile(newProfiles.length > 0 ? newProfiles[0] : initialProfiles[0]);
            }
            return newProfiles;
        });
    };

    const updateSelectedProfile = (field: keyof Profile, value: any) => {
        if (selectedProfile.isTemplate) return;
        setSelectedProfile(prev => ({...prev, [field]: value}));
    };
    
    const addAttribute = (type: 'checkAttributes' | 'replyAttributes' | 'vendorAttributes' | 'accountingAttributes') => {
        if (selectedProfile.isTemplate) return;
        const newAttr: Attribute = { id: `attr-${Date.now()}`, name: '', op: ':=', value: '' };
        updateSelectedProfile(type, [...selectedProfile[type], newAttr]);
    };
    
    const removeAttribute = (type: 'checkAttributes' | 'replyAttributes' | 'vendorAttributes' | 'accountingAttributes', attrId: string) => {
        if (selectedProfile.isTemplate) return;
        updateSelectedProfile(type, selectedProfile[type].filter(a => a.id !== attrId));
    };

    const handleAttributeChange = (type: 'checkAttributes' | 'replyAttributes' | 'vendorAttributes' | 'accountingAttributes', attrId: string, field: keyof Attribute, value: string) => {
        if (selectedProfile.isTemplate) return;
        const updatedAttrs = selectedProfile[type].map(attr => 
            attr.id === attrId ? { ...attr, [field]: value } : attr
        );
        updateSelectedProfile(type, updatedAttrs);
    };

    const saveProfile = () => {
        if(selectedProfile.isTemplate) return;
        setProfiles(prev => prev.map(p => p.id === selectedProfile.id ? selectedProfile : p));
        alert(`Profile "${selectedProfile.name}" saved!`);
    }

    return (
        <div className="grid h-full min-h-[calc(100vh-8rem)] grid-cols-1 gap-6 md:grid-cols-[300px_1fr]">
            <aside>
                <Card className="glass-card sticky top-24">
                    <CardHeader>
                        <CardTitle>Profiles</CardTitle>
                        <CardDescription>Manage and create new profiles.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-2">
                        <ScrollArea className="h-[60vh]">
                            <div className="p-2 space-y-4">
                                <div>
                                    <div className="flex justify-between items-center mb-2">
                                        <h3 className="text-sm font-semibold text-muted-foreground">My Profiles</h3>
                                        <Button variant="ghost" size="sm" onClick={addNewProfile}>
                                            <PlusCircle className="mr-2" /> Add
                                        </Button>
                                    </div>
                                    <div className="space-y-1">
                                         {profiles.filter(p => !p.isTemplate).map(profile => (
                                            <div key={profile.id} className="flex items-center group">
                                                <Button
                                                    variant={selectedProfile.id === profile.id ? 'secondary' : 'ghost'}
                                                    className="w-full justify-start"
                                                    onClick={() => handleSelectProfile(profile.id)}
                                                >
                                                    <FileText className="mr-2" />
                                                    <span className="flex-1 truncate">{profile.name}</span>
                                                </Button>
                                                <AlertDialog>
                                                    <AlertDialogTrigger asChild>
                                                        <Button variant="ghost" size="icon" className="size-8 shrink-0 opacity-0 group-hover:opacity-100">
                                                            <Trash2 className="size-4 text-destructive" />
                                                        </Button>
                                                    </AlertDialogTrigger>
                                                    <AlertDialogContent>
                                                        <AlertDialogHeader>
                                                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                            <AlertDialogDescription>
                                                                This action cannot be undone. This will permanently delete the profile "{profile.name}".
                                                            </AlertDialogDescription>
                                                        </AlertDialogHeader>
                                                        <AlertDialogFooter>
                                                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                            <AlertDialogAction onClick={() => deleteProfile(profile.id)}>Delete</AlertDialogAction>
                                                        </AlertDialogFooter>
                                                    </AlertDialogContent>
                                                </AlertDialog>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <Separator />
                                 <div>
                                    <h3 className="mb-2 text-sm font-semibold text-muted-foreground">Profile Templates</h3>
                                    <div className="space-y-1">
                                        {profiles.filter(p => p.isTemplate).map(profile => (
                                            <Button
                                                key={profile.id}
                                                variant={selectedProfile.id === profile.id ? 'secondary' : 'ghost'}
                                                className="w-full justify-start"
                                                onClick={() => handleSelectProfile(profile.id)}
                                            >
                                                {profile.name.includes('Wi-Fi') ? <Wifi className="mr-2" /> : <Building className="mr-2" />}
                                                {profile.name}
                                            </Button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </ScrollArea>
                    </CardContent>
                </Card>
            </aside>
            <main>
                <Card className="glass-card min-h-[calc(100vh-10rem)]">
                    <CardHeader>
                        <div className="flex justify-between items-start">
                            <div>
                                <CardTitle className="font-headline text-2xl">{selectedProfile.name}</CardTitle>
                                <CardDescription>{selectedProfile.description}</CardDescription>
                            </div>
                            <div className="flex gap-2">
                                {selectedProfile.isTemplate && <Button onClick={duplicateProfile}><Copy className="mr-2" /> Duplicate & Edit</Button>}
                                {!selectedProfile.isTemplate && (
                                    <>
                                        <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                <Button variant="destructive-outline"><Trash2 className="mr-2"/> Delete</Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                    <AlertDialogDescription>
                                                        This action cannot be undone. This will permanently delete the profile "{selectedProfile.name}".
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                    <AlertDialogAction onClick={() => deleteProfile(selectedProfile.id)}>Delete</AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                        <Button onClick={saveProfile}>Save Profile</Button>
                                    </>
                                )}
                            </div>
                        </div>
                        {selectedProfile.isTemplate && <p className="text-sm text-yellow-400 mt-2">This is a read-only template. Duplicate to make changes.</p>}
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Core Settings</CardTitle>
                            </CardHeader>
                            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="profile-name">Profile Name</Label>
                                    <Input id="profile-name" value={selectedProfile.name} onChange={(e) => updateSelectedProfile('name', e.target.value)} disabled={selectedProfile.isTemplate} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="workflow">Workflow</Label>
                                    <Select 
                                        value={selectedProfile.workflow} 
                                        onValueChange={(value) => updateSelectedProfile('workflow', value)}
                                        disabled={selectedProfile.isTemplate}
                                    >
                                        <SelectTrigger id="workflow">
                                            <SelectValue placeholder="Select a workflow" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {workflows.map(wf => <SelectItem key={wf} value={wf}>{wf}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="flex items-center space-x-2 pt-6">
                                    <Switch id="auth-enabled" checked={selectedProfile.authEnabled} onCheckedChange={(c) => updateSelectedProfile('authEnabled', c)} disabled={selectedProfile.isTemplate} />
                                    <Label htmlFor="auth-enabled">Authentication</Label>
                                </div>
                                <div className="flex items-center space-x-2 pt-6">
                                    <Switch id="acct-enabled" checked={selectedProfile.acctEnabled} onCheckedChange={(c) => updateSelectedProfile('acctEnabled', c)} disabled={selectedProfile.isTemplate} />
                                    <Label htmlFor="acct-enabled">Accounting</Label>
                                </div>
                            </CardContent>
                        </Card>
                         <Tabs defaultValue="check">
                            <TabsList>
                                <TabsTrigger value="check" disabled={!selectedProfile.authEnabled && !selectedProfile.isTemplate}>Check Attributes</TabsTrigger>
                                <TabsTrigger value="reply" disabled={!selectedProfile.authEnabled && !selectedProfile.isTemplate}>Reply Attributes</TabsTrigger>
                                <TabsTrigger value="accounting">Accounting Attributes</TabsTrigger>
                                <TabsTrigger value="vendor">Vendor-Specific</TabsTrigger>
                            </TabsList>
                            <TabsContent value="check">
                                <AttributeTable 
                                    attributes={selectedProfile.checkAttributes} 
                                    onAdd={() => addAttribute('checkAttributes')}
                                    onRemove={(id) => removeAttribute('checkAttributes', id)}
                                    onChange={(id, f, v) => handleAttributeChange('checkAttributes', id, f, v)}
                                    isTemplate={selectedProfile.isTemplate}
                                    isDisabled={!selectedProfile.authEnabled}
                                />
                            </TabsContent>
                            <TabsContent value="reply">
                                <AttributeTable 
                                    attributes={selectedProfile.replyAttributes}
                                    onAdd={() => addAttribute('replyAttributes')}
                                    onRemove={(id) => removeAttribute('replyAttributes', id)}
                                    onChange={(id, f, v) => handleAttributeChange('replyAttributes', id, f, v)}
                                    isTemplate={selectedProfile.isTemplate}
                                    isDisabled={!selectedProfile.authEnabled}
                                />
                            </TabsContent>
                             <TabsContent value="vendor">
                                <AttributeTable 
                                    attributes={selectedProfile.vendorAttributes}
                                    onAdd={() => addAttribute('vendorAttributes')}
                                    onRemove={(id) => removeAttribute('vendorAttributes', id)}
                                    onChange={(id, f, v) => handleAttributeChange('vendorAttributes', id, f, v)}
                                    isTemplate={selectedProfile.isTemplate}
                                />
                            </TabsContent>
                             <TabsContent value="accounting">
                                <AttributeTable 
                                    attributes={selectedProfile.accountingAttributes}
                                    onAdd={() => addAttribute('accountingAttributes')}
                                    onRemove={(id) => removeAttribute('accountingAttributes', id)}
                                    onChange={(id, f, v) => handleAttributeChange('accountingAttributes', id, f, v)}
                                    isTemplate={selectedProfile.isTemplate}
                                    isDisabled={!selectedProfile.acctEnabled}
                                />
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}

function AttributeTable({ attributes, onAdd, onRemove, onChange, isTemplate, isDisabled }: { attributes: Attribute[], onAdd: () => void, onRemove: (id: string) => void, onChange: (id: string, field: keyof Attribute, value: string) => void, isTemplate?: boolean, isDisabled?: boolean }) {
    const operators = ['==', '!=', ':=', '+=', '>', '<'];
    const finalDisabled = isTemplate || isDisabled;
    return (
        <Card>
            <CardContent className="pt-6">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Attribute Name</TableHead>
                            <TableHead>Operator</TableHead>
                            <TableHead>Value</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {attributes.map(attr => (
                            <TableRow key={attr.id}>
                                <TableCell><Input value={attr.name} onChange={(e) => onChange(attr.id, 'name', e.target.value)} disabled={finalDisabled} /></TableCell>
                                <TableCell>
                                    <Select value={attr.op} onValueChange={(v) => onChange(attr.id, 'op', v)} disabled={finalDisabled}>
                                        <SelectTrigger><SelectValue/></SelectTrigger>
                                        <SelectContent>
                                            {operators.map(op => <SelectItem key={op} value={op}>{op}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </TableCell>
                                <TableCell><Input value={attr.value} onChange={(e) => onChange(attr.id, 'value', e.target.value)} disabled={finalDisabled} /></TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="icon" onClick={() => onRemove(attr.id)} disabled={finalDisabled}>
                                        <Trash2 className="size-4 text-destructive" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                <Button variant="outline" size="sm" className="mt-4" onClick={onAdd} disabled={finalDisabled}>
                    <PlusCircle className="mr-2" /> Add Attribute
                </Button>
            </CardContent>
        </Card>
    );
}


    
