import { AlertCircle, Copy, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { siteContent } from '../content/siteContent';

export function TroubleshootingHelpBlock() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteContent.websiteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleOpen = () => {
    window.open(siteContent.websiteUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <Alert className="bg-muted/50">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle className="text-sm font-semibold">Need Help Accessing This Site?</AlertTitle>
      <AlertDescription className="text-sm space-y-3">
        <p>
          If it opens the Caffeine homepage instead of this site, close your browser completely and try again with this exact link:
        </p>
        <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
          <code className="flex-1 px-3 py-2 bg-background rounded text-xs break-all border">
            {siteContent.websiteUrl}
          </code>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
              className="gap-1.5"
            >
              <Copy className="h-3 w-3" />
              {copied ? 'Copied!' : 'Copy'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleOpen}
              className="gap-1.5"
            >
              <ExternalLink className="h-3 w-3" />
              Open
            </Button>
          </div>
        </div>
      </AlertDescription>
    </Alert>
  );
}
