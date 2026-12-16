import { createFileRoute } from '@tanstack/react-router'
import { allJobs } from 'content-collections'
import Site from '@/components/Site'
import { profile } from '@/lib/profile'

export const Route = createFileRoute('/')({
  component: () => <Site profile={profile} jobs={allJobs} />,
})
