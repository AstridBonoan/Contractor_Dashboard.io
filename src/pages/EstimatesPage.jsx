import { PageHeader } from '../components/layout/PageHeader'
import { EstimateForm } from '../components/estimates/EstimateForm'

export default function EstimatesPage() {
  return (
    <>
      <PageHeader
        title="Estimates"
        subtitle="Build line-item bids with tax-ready totals. Send to the customer when you are ready."
      />
      <EstimateForm />
    </>
  )
}
