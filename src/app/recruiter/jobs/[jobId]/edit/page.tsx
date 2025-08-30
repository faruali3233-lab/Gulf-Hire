import { RecruiterJobForm } from "@/components/recruiter-job-form";

export default function EditJobPage({ params }: { params: { jobId: string } }) {
    return <RecruiterJobForm mode="edit" jobId={params.jobId} />;
}
