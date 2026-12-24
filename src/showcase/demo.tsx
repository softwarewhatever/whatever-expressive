import type { ReactNode } from 'react'

import { M3Card as Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/expressiveness/card"

export function Demo({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <Card
      size="lg"
      data-surface="surface-container-low"
      className="mb-4 break-inside-avoid overflow-visible rounded-xl bg-surface-container-low"
    >
      <CardHeader>
        <CardTitle>
          <h2>{title}</h2>
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">{children}</CardContent>
    </Card>
  )
}

export function Row({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-3">{children}</div>
}
