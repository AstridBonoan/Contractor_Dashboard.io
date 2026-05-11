import { PageHeader } from '../components/layout/PageHeader'
import { CustomerTable } from '../components/customers/CustomerTable'
import { Button } from '../components/ui/Button'

export default function CustomersPage() {
  return (
    <>
      <PageHeader
        title="Customers"
        subtitle="Commercial, residential, and HOA accounts — lifetime value at a glance."
        action={<Button size="sm" variant="secondary">Export</Button>}
      />
      <CustomerTable />
    </>
  )
}
