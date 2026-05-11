import { PageHeader } from '../components/layout/PageHeader'
import { InvoiceOverview } from '../components/invoices/InvoiceOverview'

export default function InvoicesPage() {
  return (
    <>
      <PageHeader
        title="Invoices"
        subtitle="AR snapshot plus recent billing — keep cash flow visible between the office and the field."
      />
      <InvoiceOverview />
    </>
  )
}
