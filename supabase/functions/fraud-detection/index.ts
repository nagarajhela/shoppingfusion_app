import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const payload = await req.json();
    const { userId, eventType, data, deviceInfo } = payload;

    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    let riskScore = 0;
    let flags: string[] = [];

    // 1. Device Fingerprint Analysis
    if (deviceInfo.isEmulator) {
      riskScore += 40;
      flags.push('EMULATOR_DETECTED');
    }

    if (deviceInfo.vpnDetected) {
      riskScore += 20;
      flags.push('VPN_IP_MATCH');
    }

    // 2. Behavioral Analytics (Rate Limiting check)
    const { count, error: countError } = await supabaseAdmin
      .from('orders')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', userId)
      .gte('created_at', new Date(Date.now() - 3600000).toISOString()); // Last hour

    if (!countError && count && count > 5) {
      riskScore += 50;
      flags.push('HIGH_ORDER_VELOCITY');
    }

    // 3. AI GPS Spoofing Detection (For Delivery Partners & Orders)
    if (eventType === 'gps_update' || eventType === 'order_placed') {
      const { lat, lng } = data.location;
      
      // Simulate calling an external AI/ML endpoint or internal distance heuristic
      // e.g. Did the user travel 500km in 10 minutes?
      const isAnomalousJump = checkGeospatialAnomaly(userId, lat, lng); 
      if (isAnomalousJump) {
        riskScore += 80;
        flags.push('IMPOSSIBLE_TRAVEL_VELOCITY');
      }
    }

    // 4. Action Engine
    let action = 'ALLOW';
    if (riskScore >= 80) action = 'BLOCK';
    else if (riskScore >= 40) action = 'REQUIRE_2FA';

    // Log the fraud analysis event to the Super Admin Control Center
    await supabaseAdmin.from('fraud_logs').insert({
      user_id: userId,
      event_type: eventType,
      risk_score: riskScore,
      flags,
      action_taken: action,
      metadata: payload
    });

    return new Response(
      JSON.stringify({ riskScore, flags, action }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    });
  }
});

function checkGeospatialAnomaly(userId: string, lat: number, lng: number): boolean {
  // Mock logic: In a real system, query last known location and calculate time delta vs distance
  return false; 
}
