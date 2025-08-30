
import PostNewJobPage from "@/app/recruiter/jobs/new/page";

export default function EditJobPage({ params }: { params: { jobId: string } }) {
    return <PostNewJobPage params={params} />;
}

    