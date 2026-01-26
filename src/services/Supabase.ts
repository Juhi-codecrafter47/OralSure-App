import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { Config } from 'react-native-config';

const supabaseUrl = 'https://ijmcbpmzomqlwwsoprku.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlqbWNicG16b21xbHd3c29wcmt1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg1NjQ3MDUsImV4cCI6MjA4NDE0MDcwNX0.8YQY7MEOj5qje6yolr1K4zd5A7i1_Ux6ifPk5kHPGrE';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});