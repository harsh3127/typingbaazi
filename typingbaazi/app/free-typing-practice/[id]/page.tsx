// app/free-typing-practice/[id]/page.tsx
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import InstructionGate from '@/components/InstructionGate'

type Params = { params: Promise<{ id: string }> }

export default async function FreePracticeSetPage({ params }: Params) {
  const { id } = await params
  const supabase = await createClient()

  const { data: passage } = await supabase
    .from('free_passages')
    .select('id, title, language, difficulty, passage_text, word_count')
    .eq('id', id)
    .eq('is_active', true)
    .single()

  if (!passage) notFound()

  return (
    <InstructionGate
      passageId={passage.id}
      title={passage.title}
      passage={passage.passage_text}
      langCode={passage.language}
    />
  )
}