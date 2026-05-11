import { PageHeader } from '../components/layout/PageHeader'
import { JobStatusBoard } from '../components/jobs/JobStatusBoard'
import { Button } from '../components/ui/Button'

export default function JobsPage() {
  return (
    <>
      <PageHeader
        title="Job board"
        subtitle="Track status from scheduled to completed — optimized for dispatch and tech leads."
        action={<Button size="sm">Create job</Button>}
      />
      <JobStatusBoard />
    </>
  )
}
