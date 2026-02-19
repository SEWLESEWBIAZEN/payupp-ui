import { useSearchParams, Link } from 'react-router-dom'
import {
  Loader2,
  ArrowLeft
} from 'lucide-react'
import { useFindAgentsQuery, type FindAgentsParams } from '../lib/query'
import { PageContainer } from '../components/agents-list/PageContainer'
import { AgentCard } from '../components/agents-list/AgentCard'
import { StatusCard } from '../components/agents-list/StatusCard'
import { PageHeader, type StatusFilterValue } from '../components/agents-list/PageHeader'
import type { PayoutMethod } from '../lib/types'

function searchParamsToFindAgentsParams(
  searchParams: URLSearchParams
): FindAgentsParams | null {
  const amount = searchParams.get('amount')?.trim()
  const from = searchParams.get('from')?.trim()
  const to = searchParams.get('to')?.trim()
  if (!amount || !from || !to || parseFloat(amount) <= 0) return null
  return {
    amount,
    sendcurrency: from,
    receivecurrency: to,
  }
}

export default function AgentsListPage() {
  const [searchParams] = useSearchParams()
  const params = searchParamsToFindAgentsParams(searchParams)
  const query = useFindAgentsQuery(params)

  const amount = searchParams.get('amount') ?? ''
  const from = searchParams.get('from') ?? ''
  const to = searchParams.get('to') ?? ''

  if (!params) {
    return (
      <PageContainer>
        <div className="py-0">
          <StatusCard
            title="Missing transfer details"
            description="Please provide amount, source currency, and destination currency to find agents."
            action={
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
              >
                <ArrowLeft size={18} />
                Back to marketplace
              </Link>
            }
          />
        </div>
      </PageContainer>
    )
  }
  const rawAgents = Array.isArray(query.data) ? query.data : []
  const payoutMethod = (searchParams.get('payoutMethod') ?? '') as '' | PayoutMethod
  const statusFilter = (searchParams.get('status') ?? '') as StatusFilterValue

  const agents = rawAgents.filter((agent) => {
    if (payoutMethod && agent.availableMethods && !agent.availableMethods.includes(payoutMethod)) return false
    if (statusFilter === 'verified' && agent.kyc_level < 1) return false
    if (statusFilter === 'premium' && agent.kyc_level < 2) return false
    if (statusFilter === 'open') return true
    return true
  })

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-3">
        <PageHeader amount={amount} from={from} to={to} />
        <div className="pt-6">
        {query.isPending && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 size={42} className="animate-spin text-primary" />
            <p className="text-gray-600 font-medium">
              Searching for the best agents…
            </p>
          </div>
        )}

        {query.isSuccess && (
          <>
            {agents.length > 0 && (
              <div className="mb-2 flex items-center justify-between">
                <p className="text-muted-foreground">
                  Found{' '}
                  <span className="font-semibold text-foreground">
                    {agents.length}
                  </span>{' '}
                  agent{agents.length !== 1 ? 's' : ''}
                </p>
              </div>
            )}

            {agents.length === 0 ? (
              <StatusCard
                title="No agents found"
                description="Try adjusting the amount or currency combination."
                action={
                  <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
                  >
                    <ArrowLeft size={18} />
                    Back to marketplace
                  </Link>
                }
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {agents.map((agent) => (
                  <AgentCard key={agent.alias} agent={agent} />
                ))}
              </div>
            )}
          </>
        )}
        </div>
      </div>
    </div>
  )
}
