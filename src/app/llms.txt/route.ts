// /llms.txt — guía del sitio para agentes de IA (https://llmstxt.org)
import { llmsTxt } from '@/lib/agentes'

export const dynamic = 'force-dynamic'

export async function GET() {
  return new Response(await llmsTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
