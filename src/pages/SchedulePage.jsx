import { PageHeader } from '../components/layout/PageHeader'
import { ScheduleCalendar } from '../components/scheduling/ScheduleCalendar'
import { Button } from '../components/ui/Button'

export default function SchedulePage() {
  return (
    <>
      <PageHeader
        title="Team scheduling"
        subtitle="Technician blocks for the week — color-coded by crew for fast changes on mobile."
        action={<Button size="sm" variant="secondary">Add hold</Button>}
      />
      <ScheduleCalendar />
    </>
  )
}
