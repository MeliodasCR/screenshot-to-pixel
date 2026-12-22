import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import type { Database } from '@/integrations/supabase/types';
import { toast } from 'sonner';
type Profile = Database['public']['Tables']['profiles']['Row'];
const LearningContext = createContext<{user:User|null; ready:boolean; authOpen:boolean; setAuthOpen:(v:boolean)=>void}>({user:null,ready:false,authOpen:false,setAuthOpen:()=>{}});
export function LearningProvider({children}:{children:ReactNode}) {
 const [user,setUser]=useState<User|null>(null); const [ready,setReady]=useState(false); const [authOpen,setAuthOpen]=useState(false); const queryClient=useQueryClient();
 useEffect(()=>{ let active=true; supabase.auth.getSession().then(({data,error})=>{if(active){setUser(data.session?.user??null);setReady(true);if(error)toast.error('Your session could not be loaded. Please sign in again.');}}); const {data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{if(event!=='SIGNED_IN'&&event!=='SIGNED_OUT'&&event!=='USER_UPDATED'&&event!=='INITIAL_SESSION')return;setUser(session?.user??null);setReady(true);setAuthOpen(false);queryClient.clear();});return()=>{active=false;subscription.unsubscribe();};},[queryClient]);
 return <LearningContext.Provider value={{user,ready,authOpen,setAuthOpen}}>{children}</LearningContext.Provider>;
}
export function useLearner(){return useContext(LearningContext);}
export function useLearningData(){const {user}=useLearner();return useQuery({queryKey:['learning',user?.id],enabled:!!user,queryFn:async()=>{const [profile,summary,weekly,skills]=await Promise.all([supabase.from('profiles').select('*').eq('id',user!.id).single(),supabase.from('learning_summary').select('*').eq('user_id',user!.id).maybeSingle(),supabase.from('weekly_activity').select('*').eq('user_id',user!.id).gte('day',new Date(Date.now()-30*86400000).toISOString().slice(0,10)).order('day'),supabase.from('skill_statistics').select('*').eq('user_id',user!.id)]);for(const r of [profile,summary,weekly,skills])if(r.error)throw r.error;return{profile:profile.data as Profile,summary:summary.data,weekly:weekly.data??[],skills:skills.data??[]};}});}
export function useSaveResult(){const {user,setAuthOpen}=useLearner();const qc=useQueryClient(); const [saving,setSaving]=useState(false);return {saving,save:async(lessonId:string,skill:string,score:number,total:number,duration:number)=>{if(!user){setAuthOpen(true);return false;}setSaving(true);try{const {error}=await supabase.from('lesson_results').insert({user_id:user.id,lesson_id:lessonId,skill,score,total,duration_seconds:Math.max(0,Math.round(duration))});if(error)throw error;await qc.invalidateQueries({queryKey:['learning']});toast.success('Your progress is saved. Nicely done!');return true;}catch{toast.error('Progress could not be saved. Your result is still here; please try again.');return false;}finally{setSaving(false);}}};}
