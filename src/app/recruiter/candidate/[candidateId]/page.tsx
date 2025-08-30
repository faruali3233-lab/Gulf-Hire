

import { RecruiterCandidateProfileContent } from "@/components/recruiter-candidate-profile";

export default function RecruiterCandidateProfilePage({ params }: { params: { candidateId: string } }) {
    return <RecruiterCandidateProfileContent candidateId={params.candidateId} />;
}
