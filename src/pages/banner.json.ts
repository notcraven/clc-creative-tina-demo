import banner from '../../content/settings/banner.json';
export function GET() {
  return new Response(JSON.stringify(banner), { headers: { 'Content-Type': 'application/json' } });
}
