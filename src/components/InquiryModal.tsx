import { InquiryForm } from './InquiryForm';
import { ReusableModal } from './ReusableModal';
import {
  InquirySubmissionPayload,
  InquirySubmissionResult,
} from '../utils/validation';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitHandler?: (
    payload: InquirySubmissionPayload
  ) => Promise<InquirySubmissionResult>;
}

export function InquiryModal({
  isOpen,
  onClose,
  onSubmitHandler,
}: InquiryModalProps) {
  return (
    <ReusableModal
      isOpen={isOpen}
      onClose={onClose}
      titleId="inquiry-modal-title"
      descriptionId="inquiry-modal-desc"
      kicker="Care Coordination Desk"
      title="Send an Inquiry"
      subtitle="Contact Veyra Hospital for general questions, facility details, or assistance. Fields marked * are required."
      maxWidthClass="max-w-lg"
      closeLabel="Close inquiry modal"
    >
      <InquiryForm onClose={onClose} onSubmitHandler={onSubmitHandler} />
    </ReusableModal>
  );
}
