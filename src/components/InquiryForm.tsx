import { FormEvent, useState } from 'react';
import {
  INQUIRY_TYPE_OPTIONS,
  InquirySubmissionPayload,
  InquirySubmissionResult,
  isValidEmailAddress,
  isValidMobileNumber,
  submitDemoInquiry,
} from '../utils/validation';
import { FormField, getControlClassName } from './FormField';
import { SuccessConfirmation } from './SuccessConfirmation';

interface InquiryFormProps {
  onClose: () => void;
  onSubmitHandler?: (
    payload: InquirySubmissionPayload
  ) => Promise<InquirySubmissionResult>;
}

interface InquiryErrors {
  fullName?: string;
  mobileNumber?: string;
  emailAddress?: string;
  inquiryType?: string;
  subject?: string;
  message?: string;
}

export function InquiryForm({
  onClose,
  onSubmitHandler = submitDemoInquiry,
}: InquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPE_OPTIONS[0]);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<InquiryErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const [result, setResult] = useState<InquirySubmissionResult | null>(null);

  const validate = (): InquiryErrors => {
    const next: InquiryErrors = {};

    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }

    if (!isValidMobileNumber(mobileNumber)) {
      next.mobileNumber = 'Please enter a valid mobile number (7–15 digits).';
    }

    if (!emailAddress.trim() || !isValidEmailAddress(emailAddress)) {
      next.emailAddress = 'Please enter a valid email address.';
    }

    if (!inquiryType) {
      next.inquiryType = 'Please select an inquiry type.';
    }

    if (subject.trim().length < 3) {
      next.subject = 'Please enter a brief subject for your inquiry.';
    }

    if (message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }

    return next;
  };

  const resetForm = () => {
    setFullName('');
    setMobileNumber('');
    setEmailAddress('');
    setInquiryType(INQUIRY_TYPE_OPTIONS[0]);
    setSubject('');
    setMessage('');
    setErrors({});
    setSubmissionError('');
    setResult(null);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting || result) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmissionError('');
    setIsSubmitting(true);

    try {
      const response = await onSubmitHandler({
        fullName: fullName.trim(),
        mobileNumber: mobileNumber.trim(),
        emailAddress: emailAddress.trim(),
        inquiryType,
        subject: subject.trim(),
        message: message.trim(),
      });
      setResult(response);
    } catch {
      setSubmissionError(
        'Unable to submit your inquiry right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (result) {
    return (
      <SuccessConfirmation
        kicker="Demo Inquiry Received"
        referenceId={result.referenceId}
        message="Thank you for contacting Veyra Hospital. Your inquiry has been received in this demonstration experience."
        disclaimer="Demonstration notice: No real hospital inquiry has been sent because no live backend is connected."
        details={[
          { label: 'Name', value: result.payload.fullName },
          { label: 'Inquiry Type', value: result.payload.inquiryType },
          { label: 'Subject', value: result.payload.subject },
          { label: 'Email', value: result.payload.emailAddress },
        ]}
        onReset={resetForm}
        resetLabel="Send Another Inquiry"
        onClose={onClose}
        closeLabel="Return to Page"
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          id="inq-full-name"
          label="Full Name"
          required
          error={errors.fullName}
        >
          <input
            id="inq-full-name"
            type="text"
            required
            autoComplete="name"
            aria-required="true"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'inq-full-name-error' : undefined}
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (errors.fullName) {
                setErrors((prev) => ({ ...prev, fullName: undefined }));
              }
            }}
            placeholder="Your full name"
            className={getControlClassName(Boolean(errors.fullName))}
          />
        </FormField>

        <FormField
          id="inq-mobile"
          label="Mobile Number"
          required
          error={errors.mobileNumber}
        >
          <input
            id="inq-mobile"
            type="tel"
            required
            autoComplete="tel"
            aria-required="true"
            aria-invalid={Boolean(errors.mobileNumber)}
            aria-describedby={errors.mobileNumber ? 'inq-mobile-error' : undefined}
            value={mobileNumber}
            onChange={(e) => {
              setMobileNumber(e.target.value);
              if (errors.mobileNumber) {
                setErrors((prev) => ({ ...prev, mobileNumber: undefined }));
              }
            }}
            placeholder="+44 7700 900123"
            className={`${getControlClassName(Boolean(errors.mobileNumber))} tabular-nums`}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          id="inq-email"
          label="Email Address"
          required
          error={errors.emailAddress}
        >
          <input
            id="inq-email"
            type="email"
            required
            autoComplete="email"
            aria-required="true"
            aria-invalid={Boolean(errors.emailAddress)}
            aria-describedby={errors.emailAddress ? 'inq-email-error' : undefined}
            value={emailAddress}
            onChange={(e) => {
              setEmailAddress(e.target.value);
              if (errors.emailAddress) {
                setErrors((prev) => ({ ...prev, emailAddress: undefined }));
              }
            }}
            placeholder="you@domain.com"
            className={getControlClassName(Boolean(errors.emailAddress))}
          />
        </FormField>

        <FormField
          id="inq-type"
          label="Inquiry Type"
          required
          error={errors.inquiryType}
        >
          <select
            id="inq-type"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.inquiryType)}
            value={inquiryType}
            onChange={(e) => {
              setInquiryType(e.target.value);
              if (errors.inquiryType) {
                setErrors((prev) => ({ ...prev, inquiryType: undefined }));
              }
            }}
            className={getControlClassName(Boolean(errors.inquiryType))}
          >
            {INQUIRY_TYPE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField
        id="inq-subject"
        label="Subject"
        required
        error={errors.subject}
      >
        <input
          id="inq-subject"
          type="text"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'inq-subject-error' : undefined}
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            if (errors.subject) {
              setErrors((prev) => ({ ...prev, subject: undefined }));
            }
          }}
          placeholder="Brief summary of your inquiry"
          className={getControlClassName(Boolean(errors.subject))}
        />
      </FormField>

      <FormField
        id="inq-message"
        label="Message"
        required
        error={errors.message}
      >
        <textarea
          id="inq-message"
          rows={3}
          required
          maxLength={600}
          aria-required="true"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'inq-message-error' : undefined}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) {
              setErrors((prev) => ({ ...prev, message: undefined }));
            }
          }}
          placeholder="How can our care coordination team help?"
          className={`${getControlClassName(Boolean(errors.message))} resize-y`}
        />
      </FormField>

      {submissionError && (
        <div
          role="alert"
          className="rounded-md bg-warm-sand/15 border border-warm-sand px-4 py-2"
        >
          <p className="font-body text-body-sm text-deep-teal">{submissionError}</p>
        </div>
      )}

      <footer className="flex flex-wrap items-center justify-end gap-4 pt-4 border-t border-outline-variant mt-1">
        <button
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
          className="rounded-full border border-primary text-primary px-6 py-2 font-label text-label-lg hover:bg-surface-container transition-colors duration-150 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap shrink-0"
        >
          <span>Cancel</span>
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-8 py-2 font-label text-label-lg hover:bg-on-surface-variant transition-colors duration-150 disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap shrink-0"
        >
          {isSubmitting ? (
            <>
              <span
                className="w-4 h-4 rounded-full border-2 border-on-primary/30 border-t-on-primary animate-spin"
                aria-hidden="true"
              />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <span>Send Inquiry</span>
          )}
        </button>
      </footer>
    </form>
  );
}
