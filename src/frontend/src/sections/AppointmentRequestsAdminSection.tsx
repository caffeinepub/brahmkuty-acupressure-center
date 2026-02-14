import { useGetAppointmentRequests, useIsCallerAdmin } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Calendar, Phone, User, MessageSquare } from 'lucide-react';
import { AdminAccessHelp } from '../components/AdminAccessHelp';

export function AppointmentRequestsAdminSection() {
  const { identity } = useInternetIdentity();
  const { data: isAdmin, isLoading: isAdminLoading } = useIsCallerAdmin();
  const { data: requests, isLoading: requestsLoading, error } = useGetAppointmentRequests();

  const isAuthenticated = !!identity;

  // Don't render anything for unauthenticated users
  if (!isAuthenticated) {
    return null;
  }

  // Show loading state while checking admin status
  if (isAdminLoading) {
    return (
      <section className="py-16 bg-background">
        <div className="container max-w-6xl">
          <div className="space-y-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </section>
    );
  }

  // Show help UI for non-admin authenticated users
  if (isAuthenticated && isAdmin === false) {
    return (
      <section className="py-16 bg-background">
        <AdminAccessHelp canBootstrap={false} />
      </section>
    );
  }

  // Only render admin section for admins
  if (!isAdmin) {
    return null;
  }

  return (
    <section id="admin-appointments" className="py-16 bg-background">
      <div className="container max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Appointment Requests</h2>
          <p className="text-muted-foreground text-lg">
            Manage and review appointment requests from clients.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Appointment Requests</CardTitle>
            <CardDescription>
              View all appointment requests submitted by clients.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {requestsLoading && (
              <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            )}

            {error && (
              <Alert variant="destructive">
                <AlertTitle>Error Loading Requests</AlertTitle>
                <AlertDescription>
                  There was an error loading appointment requests. Please try again later.
                </AlertDescription>
              </Alert>
            )}

            {!requestsLoading && !error && requests && requests.length === 0 && (
              <Alert>
                <Calendar className="h-4 w-4" />
                <AlertTitle>No Appointment Requests</AlertTitle>
                <AlertDescription>
                  There are no appointment requests at this time.
                </AlertDescription>
              </Alert>
            )}

            {!requestsLoading && !error && requests && requests.length > 0 && (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[80px]">ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Preferred Date/Time</TableHead>
                      <TableHead>Notes</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {requests.map((request) => (
                      <TableRow key={request.id.toString()}>
                        <TableCell className="font-medium">
                          #{request.id.toString()}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-muted-foreground" />
                            {request.appointment.userName}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <a
                              href={`tel:${request.appointment.contact}`}
                              className="text-primary hover:underline"
                            >
                              {request.appointment.contact}
                            </a>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            {request.appointment.appointmentDate}
                          </div>
                        </TableCell>
                        <TableCell className="max-w-xs">
                          {request.appointment.reason ? (
                            <div className="flex items-start gap-2">
                              <MessageSquare className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-muted-foreground line-clamp-2">
                                {request.appointment.reason}
                              </span>
                            </div>
                          ) : (
                            <span className="text-sm text-muted-foreground italic">No notes</span>
                          )}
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
    </section>
  );
}
