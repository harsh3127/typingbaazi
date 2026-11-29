import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import FreeTypingRunner from '@/components/FreeTypingRunner'
import type { ScriptKey } from '@/lib/hindi-mappings'

type Params = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ mode?: string; time?: string; script?: string }>
}

export default async function RunPage({ params, searchParams }: Params) {
  const { id } = await params
  const sp = await searchParams
  const supabase = await createClient()

  const { data: passage } = await supabase
    .from('free_passages')
    .select('id, title, language, passage_text')
    .eq('id', id)
    .eq('is_active', true)
    .single()

  if (!passage) notFound()

  const mode = (sp.mode === 'inline' ? 'inline' : 'exam') as 'inline' | 'exam'
  const durationMin = Number(sp.time) || 10
  const validScripts: ScriptKey[] = ['inscript', 'krutidev', 'remington_gail', 'remington_cbi']
  const script = validScripts.includes(sp.script as ScriptKey) ? (sp.script as ScriptKey) : 'inscript'

  return (
    <FreeTypingRunner
      passageId={passage.id}
      title={passage.title}
      passage={passage.passage_text}
      langCode={passage.language}
      initialMode={mode}
      initialDuration={durationMin}
      initialScript={script}
    />
  )
}