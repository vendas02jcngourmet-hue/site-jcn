// roda uma função do Supabase localmente na porta PORT (o Supabase escolhe a porta sozinho; aqui o teste escolhe)
const porta = Number(Deno.env.get('PORT') || '8000');
const original = Deno.serve.bind(Deno);
// @ts-ignore troca só a porta
Deno.serve = (h: any) => original({ port: porta, hostname: '127.0.0.1', onListen() {} }, h);
await import(Deno.args[0]);
