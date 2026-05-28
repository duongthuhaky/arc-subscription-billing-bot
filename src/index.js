require('dotenv').config();

function nextRun(intervalSeconds) {
  return new Date(Date.now() + intervalSeconds * 1000).toISOString();
}

const plans = [
  { id: 1, name: 'Basic', interval: 86400 },
  { id: 2, name: 'Pro', interval: 604800 },
];

for (const p of plans) {
  console.log(`[arc-subscription-billing-bot] plan ${p.id} (${p.name}) next billing: ${nextRun(p.interval)}`);
}
console.log('TODO: integrate with ArcSub contract + x402 payment checks');
