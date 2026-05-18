import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";
import { Configuration, OpenAIApi } from "https://esm.sh/openai@3.2.1";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { query, userId, userLocation } = await req.json();

    // Initialize Supabase Client
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // Context aware query to find local restaurants and products
    const { data: localProducts, error: dbError } = await supabaseClient
      .rpc('get_hyperlocal_recommendations', {
        search_query: query,
        user_lat: userLocation?.lat || 0,
        user_lng: userLocation?.lng || 0,
        radius_km: 10
      });

    if (dbError) throw dbError;

    // Initialize OpenAI for ChatGPT-style response
    const configuration = new Configuration({ apiKey: Deno.env.get('OPENAI_API_KEY') });
    const openai = new OpenAIApi(configuration);

    const systemPrompt = `
      You are the ShopFusion AI Assistant. You help users buy food, groceries, and electronics.
      The user is asking: "${query}".
      Based on our database, here are available items near them: ${JSON.stringify(localProducts)}
      Provide a highly conversational, Apple-like premium response recommending the best items to add to their Unified Cart.
    `;

    const chatResponse = await openai.createChatCompletion({
      model: "gpt-4",
      messages: [{ role: "system", content: systemPrompt }],
      temperature: 0.7,
    });

    const aiMessage = chatResponse.data.choices[0].message?.content;

    // Log the interaction for analytics (as requested in architecture)
    await supabaseClient.from('ai_logs').insert({
      user_id: userId,
      query: query,
      response: aiMessage,
      context: { localProducts, location: userLocation }
    });

    return new Response(
      JSON.stringify({
        message: aiMessage,
        recommendations: localProducts?.slice(0, 3) || [] // Top 3 items
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    });
  }
});
