// /ads.txt 를 자동으로 만들어요. (애드센스 승인 후 "ads.txt 문제" 경고를 막아줘요)
import { ADSENSE } from '../consts';

export function GET() {
  const pub = ADSENSE.client.replace(/^ca-/, '');
  const body = pub
    ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`
    : '# AdSense not configured yet\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
