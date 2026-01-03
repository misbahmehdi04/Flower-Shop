import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const supUrl = 'https://kprxgmvjionvxpkicpfl.supabase.co'
const supKey = 'sb_publishable_jmYZDnsdX0XL7v73ZvEgcQ_40_gGKyy'
const supabase = createClient(supUrl, supKey)

export default supabase
