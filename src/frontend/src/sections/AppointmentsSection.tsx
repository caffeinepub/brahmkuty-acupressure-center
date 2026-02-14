import { useState } from 'react';
import { useSubmitAppointmentRequest } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Calendar, Clock, Loader2, CheckCircle2 } from 'lucide-react';
import type { AppointmentRequest } from '../backend';

export function AppointmentsSection() {
  const [formData, setFormData] = useState<AppointmentRequest>({
    userName: '',
    contact: '',
    appointmentDate: '',
    reason: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSuccess, setShowSuccess] = useState(false);

  const submitMutation = useSubmitAppointmentRequest();

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.userName.trim()) {
      newErrors.userName = 'Full name is required';
    }

    if (!formData.contact.trim()) {
      newErrors.contact = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.contact.replace(/\D/g, ''))) {
      newErrors.contact = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.appointmentDate.trim()) {
      newErrors.appointmentDate = 'Preferred date and time are required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await submitMutation.mutateAsync(formData);
      setShowSuccess(true);
      setFormData({
        userName: '',
        contact: '',
        appointmentDate: '',
        reason: '',
      });
      setErrors({});

      // Hide success message after 5 seconds
      setTimeout(() => setShowSuccess(false), 5000);
    } catch (error) {
      console.error('Failed to submit appointment request:', error);
    }
  };

  const handleInputChange = (field: keyof AppointmentRequest, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const isSubmitting = submitMutation.isPending;
  const isSuccess = showSuccess;

  return (
    <section id="appointments" className="py-16 bg-muted/30">
      <div className="container max-w-2xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Book an Appointment</h2>
          <p className="text-muted-foreground text-lg">
            Schedule your visit to Brahmkuty Acupressure Center. We'll get back to you shortly to confirm your appointment.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Appointment Request Form</CardTitle>
            <CardDescription>
              Fill out the form below and we'll contact you to confirm your appointment.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isSuccess && (
              <Alert className="mb-6 border-success bg-success/10">
                <CheckCircle2 className="h-4 w-4 text-success" />
                <AlertDescription className="text-success">
                  Thank you! Your appointment request has been submitted successfully. We'll contact you soon to confirm your appointment.
                </AlertDescription>
              </Alert>
            )}

            {submitMutation.isError && (
              <Alert variant="destructive" className="mb-6">
                <AlertDescription>
                  Failed to submit appointment request. Please try again or contact us directly.
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="userName">
                  Full Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="userName"
                  value={formData.userName}
                  onChange={(e) => handleInputChange('userName', e.target.value)}
                  placeholder="Enter your full name"
                  disabled={isSubmitting || isSuccess}
                  className={errors.userName ? 'border-destructive' : ''}
                />
                {errors.userName && (
                  <p className="text-sm text-destructive">{errors.userName}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact">
                  Phone Number <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="contact"
                  type="tel"
                  value={formData.contact}
                  onChange={(e) => handleInputChange('contact', e.target.value)}
                  placeholder="Enter your phone number"
                  disabled={isSubmitting || isSuccess}
                  className={errors.contact ? 'border-destructive' : ''}
                />
                {errors.contact && (
                  <p className="text-sm text-destructive">{errors.contact}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="appointmentDate">
                  Preferred Date & Time <span className="text-destructive">*</span>
                </Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground pointer-events-none" />
                  <Input
                    id="appointmentDate"
                    value={formData.appointmentDate}
                    onChange={(e) => handleInputChange('appointmentDate', e.target.value)}
                    placeholder="e.g., Monday, Feb 17 at 2:00 PM"
                    disabled={isSubmitting || isSuccess}
                    className={`pl-10 ${errors.appointmentDate ? 'border-destructive' : ''}`}
                  />
                </div>
                {errors.appointmentDate && (
                  <p className="text-sm text-destructive">{errors.appointmentDate}</p>
                )}
                <p className="text-sm text-muted-foreground">
                  Please specify your preferred date and time. We'll confirm availability.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reason">Additional Notes (Optional)</Label>
                <Textarea
                  id="reason"
                  value={formData.reason}
                  onChange={(e) => handleInputChange('reason', e.target.value)}
                  placeholder="Tell us about your wellness goals or any specific concerns..."
                  rows={4}
                  disabled={isSubmitting || isSuccess}
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isSubmitting || isSuccess}
                size="lg"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : isSuccess ? (
                  <>
                    <CheckCircle2 className="mr-2 h-4 w-4" />
                    Request Submitted
                  </>
                ) : (
                  <>
                    <Clock className="mr-2 h-4 w-4" />
                    Request Appointment
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
