import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';

const SUPABASE_URL = 'https://qtvkedhtkxfeuirrutez.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF0dmtlZGh0a3hmZXVpcnJ1dGV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQyMDE5OTQsImV4cCI6MjA3OTc3Nzk5NH0.Ydk3xmXk3JpNsWJd1lLNhh0Awj3RbNYCCj9Iix3q5ng';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY); 