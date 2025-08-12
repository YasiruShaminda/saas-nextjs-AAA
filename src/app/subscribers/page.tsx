
'use client';

import { useState, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, Trash2, Upload, FileWarning, Eye, EyeOff } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Input } from '@/components/ui/input';

const sampleSubscribers = [
    { id: 1, username: 'user_one', pass: 'pass123', fullname: 'User One', plan: 'Premium' },
    { id: 2, username: 'user_two', pass: 'secret', fullname: 'User Two', plan: 'Basic' },
    { id: 3, username: 'user_three', pass: 'qwerty', fullname: 'User Three', plan: 'Premium' },
    { id: 4, username: 'user_four', pass: 'password', fullname: 'User Four', plan: 'Family' },
];

const columnMapping = {
    username: 'username',
    password: 'pass'
}

export default function SubscribersPage() {
    const [subscribers, setSubscribers] = useState(sampleSubscribers);
    const [showPassword, setShowPassword] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileSelect = (file: File) => {
        // This is a placeholder for the re-upload logic.
        // In a real implementation, you would parse the CSV and update the state.
        console.log("New file selected:", file.name);
        alert(`File "${file.name}" ready for upload. Data will be replaced upon confirmation.`);
    };

    const handleDeleteAndReupload = () => {
        // This would trigger the file input after confirmation.
        fileInputRef.current?.click();
    };

    const downloadCsv = () => {
        const headers = Object.keys(subscribers[0]);
        const csvContent = "data:text/csv;charset=utf-8," 
            + [headers.join(","), ...subscribers.map(row => headers.map(h => (row as any)[h]).join(","))].join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "subscribers.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="mx-auto max-w-5xl space-y-8">
            <Card className="glass-card">
                <CardHeader>
                    <CardTitle>Subscriber Management</CardTitle>
                    <CardDescription>View, manage, and update your user data.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-lg border p-4 bg-muted/20">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Username Column</p>
                            <p className="text-lg font-semibold">{columnMapping.username}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Password Column</p>
                            <p className="text-lg font-semibold">{columnMapping.password}</p>
                        </div>
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold">Subscriber Data Preview</h3>
                             <Button variant="ghost" size="sm" onClick={() => setShowPassword(!showPassword)}>
                                {showPassword ? <EyeOff className="mr-2" /> : <Eye className="mr-2" />}
                                {showPassword ? 'Hide' : 'Show'} Passwords
                            </Button>
                        </div>
                        <div className="overflow-x-auto rounded-lg border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        {subscribers.length > 0 && Object.keys(subscribers[0]).map(key => (
                                            <TableHead key={key}>{key}</TableHead>
                                        ))}
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {subscribers.map((subscriber) => (
                                        <TableRow key={subscriber.id}>
                                            {Object.entries(subscriber).map(([key, value]) => (
                                                <TableCell key={key}>
                                                    {key === 'pass' && !showPassword ? '********' : value}
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col sm:flex-row justify-between items-center gap-4">
                     <p className="text-sm text-muted-foreground text-center sm:text-left">
                        A total of {subscribers.length} subscribers are in the system.
                    </p>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={downloadCsv}>
                            <Download className="mr-2" />
                            Download CSV
                        </Button>
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="destructive">
                                    <Trash2 className="mr-2" />
                                    Delete and Re-upload
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <div className="mx-auto mb-4 flex items-center justify-center size-16 bg-destructive/10 rounded-full border border-destructive/20">
                                        <FileWarning className="size-8 text-destructive" />
                                    </div>
                                    <AlertDialogTitle className="text-center">Are you absolutely sure?</AlertDialogTitle>
                                    <AlertDialogDescription className="text-center">
                                        This will permanently delete all current subscriber data. You can download the data first.
                                        You will be prompted to upload a new CSV file.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={handleDeleteAndReupload} className="bg-destructive hover:bg-destructive/90">
                                        Yes, delete and re-upload
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                         <Input
                            ref={fileInputRef}
                            type="file"
                            className="hidden"
                            accept=".csv"
                            onChange={(e) => { if (e.target.files?.[0]) handleFileSelect(e.target.files[0]) }}
                        />
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}
