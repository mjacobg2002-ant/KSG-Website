import { IntakeForm, type IntakeField } from "../dental/IntakeForm";

const fields: IntakeField[] = [
  { name: "contactName", label: "Your name", type: "text", required: true, autoComplete: "name", maxLength: 120, half: true },
  { name: "practiceName", label: "Practice or business name", type: "text", required: true, autoComplete: "organization", half: true },
  { name: "website", label: "Website", type: "url", required: true, placeholder: "yourpractice.com", autoComplete: "url", half: true },
  { name: "email", label: "Business email", type: "email", required: true, autoComplete: "email", half: true },
  {
    name: "notes",
    label: "Anything we should know",
    type: "textarea",
    maxLength: 800,
    placeholder: "Your city, what you want more of, or that you're opening soon",
  },
];

/** The free written assessment request. No phone number, no patient details. */
export function AssessmentForm() {
  return (
    <div className="bg-[#131d32] border-t-2 border-blue-500 p-5 sm:p-9 lg:p-10 [&_form_a]:inline-flex [&_form_a]:items-center [&_form_a]:min-h-[44px]">
      <IntakeForm
        kind="free-assessment"
        fields={fields}
        submitLabel="Request My Free Assessment"
        successTitle="Thank you. Your assessment request is in."
        successBody="We’ll review your website, local search presence, and any visible Google Ads, then send your written assessment to the email you gave us."
      />
    </div>
  );
}
