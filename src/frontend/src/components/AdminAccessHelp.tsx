import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldAlert, ShieldCheck, Loader2 } from 'lucide-react';

interface AdminAccessHelpProps {
  onRequestAccess?: () => void;
  isRequesting?: boolean;
  canBootstrap?: boolean;
}

export function AdminAccessHelp({ onRequestAccess, isRequesting = false, canBootstrap = false }: AdminAccessHelpProps) {
  return (
    <div className="container max-w-2xl py-16">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <ShieldAlert className="h-8 w-8 text-warning" />
            <CardTitle className="text-2xl">Administrator Access Required</CardTitle>
          </div>
          <CardDescription>
            You do not have administrator access to view appointment requests.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {canBootstrap ? (
            <>
              <Alert>
                <ShieldCheck className="h-4 w-4" />
                <AlertTitle>First-Time Setup Available</AlertTitle>
                <AlertDescription>
                  No administrators have been configured yet. You can claim administrator access by completing the one-time setup.
                </AlertDescription>
              </Alert>
              <Button 
                onClick={onRequestAccess} 
                disabled={isRequesting}
                className="w-full"
              >
                {isRequesting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Setting up...
                  </>
                ) : (
                  'Claim Administrator Access'
                )}
              </Button>
            </>
          ) : (
            <Alert>
              <ShieldAlert className="h-4 w-4" />
              <AlertTitle>Contact an Administrator</AlertTitle>
              <AlertDescription>
                An administrator has already been configured for this system. Please contact them to request access to view appointment requests.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
