export async function onRequestGet(context) {
  let dbConnected = false;
  if (context.env && context.env.DB) {
    const row = await context.env.DB.prepare('SELECT 1 AS ok').first();
    dbConnected = Boolean(row && row.ok === 1);
  }
  return new Response(
    JSON.stringify({ ok: true, db: dbConnected }),
    { headers: { 'Content-Type': 'application/json; charset=UTF-8' } }
  );
}
