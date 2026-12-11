import { AppointmentForm } from './AppointmentForm';
import { ReusableModal } from './ReusableModal';
import {
  AppointmentSubmissionPayload,
  AppointmentSubmissionResult,
} from '../utils/validation';

interface AppointmentModalProps {
  isOpen: boolean;
  defaultSpeciality?: string;
  defaultDoctor?: string;
  onClose: () => void;
  onSubmitHandler?: (
    payload: AppointmentSubmissionPayload
  ) => Promise<AppointmentSubmissionResult>;
}

export function AppointmentModal({
  isOpen,
  defaultSpeciality = 'Cardiology',
  defaultDoctor = '',
  onClose,
  onSubmitHandler,
}: AppointmentModalProps) {
  return (
    <ReusableModal
      isOpen={isOpen}
      onClose={onClose}
      titleId="appointment-modal-title"
      descriptionId="appointment-modal-desc"
      kicker="Appointments & Consultations"
      title="Request an Appointment"
      subtitle="Share your preferred specialist and consultation time. Fields marked * are required."
      maxWidthClass="max-w-2xl"
      closeLabel="Close appointment request modal"
    >
      <AppointmentForm
        defaultSpeciality={defaultSpeciality}
        defaultDoctor={defaultDoctor}
        onClose={onClose}
        onSubmitHandler={onSubmitHandler}
      />
    </ReusableModal>
  );
}
