import { StatStrip } from '@/components/dashboard/Parts';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ZoneMark } from '@/components/site/ZoneMark';
import { ROLE_ZONE } from '@/lib/zones';
import type { UserRole } from '@/types';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Users as UsersIcon, Search } from 'lucide-react';
import { mockUsers } from '@/data/mockData';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';

export default function Users() {
  const [searchQuery, setSearchQuery] = useState('');
  const { getRoleLabel } = useAuth();

  const filteredUsers = mockUsers.filter(
    (u) =>
      u.nom.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.prenom.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const roleStats = [
    { role: 'doctor', count: mockUsers.filter(u => u.role === 'doctor').length, label: 'Médecins' },
    { role: 'receptionist', count: mockUsers.filter(u => u.role === 'receptionist').length, label: 'Réceptionnistes' },
    { role: 'patient', count: mockUsers.filter(u => u.role === 'patient').length, label: 'Patients' },
    { role: 'pharmacist', count: mockUsers.filter(u => u.role === 'pharmacist').length, label: 'Pharmaciens' },
    { role: 'cashier', count: mockUsers.filter(u => u.role === 'cashier').length, label: 'Caissiers' },
    { role: 'director', count: mockUsers.filter(u => u.role === 'director').length, label: 'Direction' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-[26px] leading-tight">Gestion des utilisateurs
          </h1>
          <p className="text-muted-foreground">
            Vue d'ensemble de tous les utilisateurs du système
          </p>
        </div>

        <StatStrip items={roleStats.map((s) => ({ label: s.label, value: s.count }))} />

        {/* Search */}
        <div className="max-w-md"><div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par nom ou email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div></div>

        {/* Users Table */}
        <Card >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              
              Liste des utilisateurs
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Utilisateur</TableHead>
                    <TableHead className="hidden md:table-cell">Email</TableHead>
                    <TableHead className="hidden lg:table-cell">Téléphone</TableHead>
                    <TableHead>Rôle</TableHead>
                    <TableHead className="hidden sm:table-cell">Date d'inscription</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="py-10 text-center text-muted-foreground">
                        Aucun utilisateur ne correspond à la recherche.
                      </TableCell>
                    </TableRow>
                  )}
                  {filteredUsers.map((user, index) => (
                    <TableRow key={user.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.05}s` }}>
                      <TableCell>
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="h-10 w-10 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
                            {user.prenom[0]}{user.nom[0]}
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold">{user.prenom} {user.nom}</p>
                            <p className="text-sm text-muted-foreground break-all md:hidden">{user.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">{user.email}</TableCell>
                      <TableCell className="hidden lg:table-cell whitespace-nowrap">{user.telephone || '-'}</TableCell>
                      <TableCell>
                        <RoleTag role={user.role}>{getRoleLabel(user.role)}</RoleTag>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell text-muted-foreground">
                        {user.createdAt.toLocaleDateString('fr-FR')}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

function RoleTag({ role, children }: { role: UserRole; children: React.ReactNode }) {
  const zone = ROLE_ZONE[role];
  return (
    <span className="inline-flex items-center gap-2 text-sm font-bold">
      {zone ? (
        <ZoneMark zone={zone} size="sm" />
      ) : (
        <span aria-hidden className="inline-flex h-5 w-5 items-center justify-center rounded-[3px] border-2 border-foreground text-[10px] font-bold">P</span>
      )}
      {children}
    </span>
  );
}
