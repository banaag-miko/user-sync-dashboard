'use client';

import { useState } from 'react';
import { User } from '@/types';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDate } from '@/lib/utils';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';

interface UserSyncTableProps {
    initialUsers: User[];
}

export default function UserSyncTable({ initialUsers }: UserSyncTableProps) {
    const [users, setUsers] = useState<User[]>(initialUsers);
    const [syncingUsers, setSyncingUsers] = useState<Set<number>>(new Set());

    const handleSync = async (userId: number) => {
        // Add user to syncing set
        setSyncingUsers((prev) => new Set(prev).add(userId));

        try {
            const response = await fetch('/api/sync-user', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ userId }),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.error || data.message);
            }

            // Update the user in the local state
            setUsers((prevUsers) =>
                prevUsers.map((user) =>
                    user.id === userId ? { ...user, synced_at: data.user.synced_at } : user
                )
            );

            toast.success(`${data.user.name} has been synchronized successfully.`);
        } catch (error) {
            toast.error(error instanceof Error ? error.message : 'An unknown error occurred');
        } finally {
            // Remove user from syncing set
            setSyncingUsers((prev) => {
                const newSet = new Set(prev);
                newSet.delete(userId);
                return newSet;
            });
        }
    };

    const getSyncStatus = (user: User) => {
        if (syncingUsers.has(user.id)) {
            return (
                <span className="flex items-center gap-2 text-blue-600">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Syncing...
                </span>
            );
        }

        if (user.synced_at) {
            return (
                <span className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="h-4 w-4" />
                    Synced
                </span>
            );
        }

        return (
            <span className="flex items-center gap-2 text-amber-600">
                <XCircle className="h-4 w-4" />
                Not Synced
            </span>
        );
    };

    const unsyncedCount = users.filter((user) => !user.synced_at).length;
    const syncedCount = users.filter((user) => user.synced_at).length;

    return (
        <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total Users
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{users.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Synced
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">{syncedCount}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Pending Sync
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-amber-600">{unsyncedCount}</div>
                    </CardContent>
                </Card>
            </div>

            {/* Users Table */}
            <Card>
                <CardHeader>
                    <CardTitle>User Synchronization</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Last Synced</TableHead>
                                <TableHead className="text-right pr-12">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.map((user) => (
                                <TableRow key={user.id} className='h-12'>
                                    <TableCell className="font-medium">{user.id}</TableCell>
                                    <TableCell>{user.name}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>{getSyncStatus(user)}</TableCell>
                                    <TableCell>{formatDate(user.synced_at)}</TableCell>
                                    <TableCell className="text-right pr-5">
                                        {!user.synced_at && (
                                            <Button
                                                onClick={() => handleSync(user.id)}
                                                disabled={syncingUsers.has(user.id)}
                                                size="sm"
                                                className='w-28'
                                            >
                                                {syncingUsers.has(user.id) ? (
                                                    <>
                                                        <Loader2 className="mr-1 h-4 w-4 animate-spin" />
                                                        Syncing...
                                                    </>
                                                ) : (
                                                    'Sync Data'
                                                )}
                                            </Button>
                                        )}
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