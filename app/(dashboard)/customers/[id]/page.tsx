"use client";

import { use } from "react";
import Link from "next/link";
import { useCustomer } from "@/hooks/use-customers";
import { useCustomerProjects } from "@/hooks/use-projects";
import { formatDate, formatCurrency, getInitials, getStatusColor, getPriorityColor } from "@/lib/utils";
import {
    ArrowLeft,
    Pencil,
    Mail,
    Phone,
    MapPin,
    Calendar,
    FolderKanban,
    Plus,
    Eye,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

export default function CustomerDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = use(params);
    const { data: customer, isLoading: customerLoading } = useCustomer(id);
    const { data: projects, isLoading: projectsLoading } = useCustomerProjects(id);

    if (customerLoading) {
        return (
            <div className="space-y-6">
                <div className="flex items-center gap-4">
                    <Skeleton className="h-10 w-10 rounded-lg" />
                    <div className="space-y-2">
                        <Skeleton className="h-8 w-64" />
                        <Skeleton className="h-4 w-40" />
                    </div>
                </div>
                <Skeleton className="h-64 w-full" />
            </div>
        );
    }

    if (!customer) {
        return (
            <div className="space-y-6">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/customers">
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <Card>
                    <CardContent className="py-12 text-center">
                        <p className="text-muted-foreground">Customer not found</p>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/customers">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <Avatar className="h-14 w-14">
                        <AvatarFallback className="bg-gradient-to-br from-violet-500 to-purple-600 text-white text-lg">
                            {getInitials(customer.name)}
                        </AvatarFallback>
                    </Avatar>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">{customer.name}</h1>
                        <div className="flex items-center gap-2 mt-1">
                            <Badge variant={customer.tag === "special" ? "default" : "secondary"}>
                                {customer.tag}
                            </Badge>
                            <Badge
                                variant={customer.status === "active" ? "default" : "secondary"}
                                className={
                                    customer.status === "active"
                                        ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                                        : ""
                                }
                            >
                                {customer.status}
                            </Badge>
                        </div>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" asChild>
                        <Link href={`/customers/${id}/edit`}>
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit
                        </Link>
                    </Button>
                    <Button asChild>
                        <Link href={`/projects/new?customer=${id}`}>
                            <Plus className="mr-2 h-4 w-4" />
                            New Project
                        </Link>
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-1">
                {/* Overview */}
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-base">Customer Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {/* Contact Info Row */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted shrink-0">
                                    <Phone className="h-4 w-4 text-muted-foreground" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs text-muted-foreground">Mobile</p>
                                    <p className="text-sm font-medium truncate">{customer.mobile}</p>
                                </div>
                            </div>

                            {customer.email && (
                                <div className="flex items-center gap-2">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted shrink-0">
                                        <Mail className="h-4 w-4 text-muted-foreground" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-xs text-muted-foreground">Email</p>
                                        <p className="text-sm font-medium truncate">{customer.email}</p>
                                    </div>
                                </div>
                            )}

                            {customer.address && (
                                <div className="flex items-center gap-2">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted shrink-0">
                                        <MapPin className="h-4 w-4 text-muted-foreground" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-xs text-muted-foreground">Address</p>
                                        <p className="text-sm font-medium truncate">{customer.address}</p>
                                    </div>
                                </div>
                            )}

                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted shrink-0">
                                    <Calendar className="h-4 w-4 text-muted-foreground" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs text-muted-foreground">Added on</p>
                                    <p className="text-sm font-medium truncate">{formatDate(customer.created_at)}</p>
                                </div>
                            </div>
                        </div>

                        {/* Additional Info Row */}
                        {(customer.added_by || customer.referred_by || customer.details) && (
                            <>
                                <Separator />
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                    <div className="space-y-1">
                                        {customer.added_by && (
                                            <div>
                                                <span className="text-muted-foreground">Added by: </span>
                                                <span className="font-medium">{customer.added_by}</span>
                                            </div>
                                        )}
                                        {customer.referred_by && (
                                            <div>
                                                <span className="text-muted-foreground">Referred by: </span>
                                                <span className="font-medium">{customer.referred_by}</span>
                                            </div>
                                        )}
                                    </div>
                                    {customer.details && (
                                        <div>
                                            <span className="text-muted-foreground">Notes: </span>
                                            <span className="text-muted-foreground italic whitespace-pre-wrap">
                                                {customer.details}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}

                        <Separator />

                        {/* Compact Statistics */}
                        <div className="grid grid-cols-3 gap-4 text-center">
                            <div className="p-2 rounded-lg bg-violet-50 dark:bg-violet-900/20">
                                <p className="text-lg font-bold text-violet-600 dark:text-violet-400">
                                    {customer.total_projects}
                                </p>
                                <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Total</p>
                            </div>
                            <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-900/20">
                                <p className="text-lg font-bold text-amber-600 dark:text-amber-400">
                                    {customer.running_projects}
                                </p>
                                <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Active</p>
                            </div>
                            <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/20">
                                <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                                    {customer.completed_projects}
                                </p>
                                <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Done</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Projects List Full Width  */}
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                    <div>
                        <CardTitle className="text-lg">Projects</CardTitle>
                        <CardDescription>All projects for this customer</CardDescription>
                    </div>
                    <FolderKanban className="h-5 w-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    {projectsLoading ? (
                        <div className="space-y-3">
                            {[1, 2, 3].map((i) => (
                                <Skeleton key={i} className="h-12 w-full" />
                            ))}
                        </div>
                    ) : projects?.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                            <p>No projects yet</p>
                            <Button variant="link" asChild className="mt-2">
                                <Link href={`/projects/new?customer=${id}`}>
                                    Create first project
                                </Link>
                            </Button>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[60px]">Sl. No.</TableHead>
                                        <TableHead>Invoice</TableHead>
                                        <TableHead>Project</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Start Date</TableHead>
                                        <TableHead>Delivery Date</TableHead>
                                        <TableHead className="text-right">Amount</TableHead>
                                        <TableHead className="w-[70px]"></TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {projects?.map((project, index) => (
                                        <TableRow key={project.id}>
                                            <TableCell className="font-medium text-muted-foreground">
                                                {index + 1}
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="outline">
                                                    #{project.invoice_no}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <p className="font-medium">{project.title}</p>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex flex-col gap-1 items-start">
                                                    <Badge
                                                        variant="secondary"
                                                        className={getStatusColor(project.status)}
                                                    >
                                                        {project.status}
                                                    </Badge>
                                                    <Badge
                                                        variant="outline"
                                                        className={`text-xs ${getPriorityColor(project.priority)}`}
                                                    >
                                                        {project.priority}
                                                    </Badge>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                {project.start_date ? formatDate(project.start_date) : "-"}
                                            </TableCell>
                                            <TableCell>
                                                {project.end_date ? formatDate(project.end_date) : "-"}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <div className="space-y-0.5">
                                                    <p className="font-medium">
                                                        {formatCurrency(project.total_cost)}
                                                    </p>
                                                    <p className="text-xs text-emerald-600">
                                                        Paid: {formatCurrency(project.paid_amount)}
                                                    </p>
                                                    {project.pending_amount > 0 && (
                                                        <p className="text-xs text-amber-600">
                                                            Due: {formatCurrency(project.pending_amount)}
                                                        </p>
                                                    )}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Button variant="ghost" size="icon" asChild>
                                                    <Link href={`/projects/${project.id}`}>
                                                        <Eye className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
