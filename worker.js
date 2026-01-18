export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    
    // CORS headers
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Content-Type': 'application/json',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    // Capture User IP from Cloudflare headers
    const clientIP = request.headers.get('cf-connecting-ip') || request.headers.get('x-real-ip');
    const ray = request.headers.get('cf-ray') || '';
    const colo = request.headers.get('cf-ipcountry') || 'UNK';

    // Route: /api/ip (Main Detection)
    if (url.pathname === '/api/ip' || url.pathname === '/') {
      const results = {};
      
      // Attempt to fetch from multiple sources in parallel
      const sources = [
        { name: 'ipinfo', url: `https://ipinfo.io/${clientIP}/json` },
        { name: 'ip_api', url: `http://ip-api.com/json/${clientIP}?fields=status,message,country,countryCode,regionName,city,zip,lat,lon,timezone,isp,org,as,proxy,hosting,query` }
      ];

      try {
        const fetchPromises = sources.map(s => 
          fetch(s.url).then(r => r.json()).catch(e => ({ error: true, message: e.message }))
        );
        
        const [ipinfo, ipapi] = await Promise.all(fetchPromises);
        
        results.ip = clientIP;
        results.info = {
          city: ipinfo.city || ipapi.city,
          region: ipinfo.region || ipapi.regionName,
          country: ipinfo.country || ipapi.countryCode,
          loc: ipinfo.loc || `${ipapi.lat},${ipapi.lon}`,
          org: ipinfo.org || ipapi.as || ipapi.isp,
          postal: ipinfo.postal || ipapi.zip,
          timezone: ipinfo.timezone || ipapi.timezone
        };

        // Basic Proxy/Hosting Detection logic
        const orgUpper = (results.info.org || '').toUpperCase();
        const hostingKeywords = [
          'CLOUD', 'HOSTING', 'DATA CENTER', 'DATACENTER', 'SERVER', 'VPS', 'VIRTUAL', 
          'AMAZON', 'AWS', 'GOOGLE', 'AZURE', 'ALIBABA', 'TENCENT', 'HETZNER', 'OVH', 
          'DIGITALOCEAN', 'LINODE', 'VULTR', 'CHOOPA', 'M247', 'LEASEWEB'
        ];
        
        results.is_proxy = ipapi.proxy || ipapi.hosting || hostingKeywords.some(k => orgUpper.includes(k));
        results.ray = ray;
        results.colo = colo;

        return new Response(JSON.stringify(results), { headers: corsHeaders });
      } catch (err) {
        return new Response(JSON.stringify({ error: 'Failed to fetch IP data', details: err.message }), { status: 500, headers: corsHeaders });
      }
    }

    // Route: /api/dns-check (DNS Leak helper)
    if (url.pathname === '/api/dns-check') {
      // This simple endpoint returns the IP seen by the worker when called via a unique subdomain
      return new Response(JSON.stringify({ ip: clientIP, headers: Object.fromEntries(request.headers) }), { headers: corsHeaders });
    }

    // Route: /api/media-check (Basic Media Accessibility)
    // In a real scenario, this would involve more complex checks. Here we provide a template.
    if (url.pathname === '/api/media-check') {
      // Basic check based on region (mock for simple implementation)
      const region = request.cf.country;
      const media = {
        netflix: ['US', 'HK', 'SG', 'JP', 'GB'].includes(region) ? 'Available' : 'Restricted',
        tiktok: ['US', 'SG', 'JP'].includes(region) ? 'Available' : 'Restricted (or Proxy Needed)',
        disney: ['US', 'HK', 'SG'].includes(region) ? 'Available' : 'Restricted'
      };
      return new Response(JSON.stringify({ region, media }), { headers: corsHeaders });
    }

    return new Response(JSON.stringify({ error: 'Not Found' }), { status: 404, headers: corsHeaders });
  }
};
