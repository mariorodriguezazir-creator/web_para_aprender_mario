import type { User } from '@supabase/supabase-js'
import { cache } from 'react'

import { createSupabaseServerClient } from '@/lib/supabase/server'

export const getCurrentUser = cache(async (): Promise<User | null> => {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return user
})
