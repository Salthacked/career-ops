// tests/ollama-eval-endpoint.test.mjs — ollama-eval must call the native
// /api/chat endpoint and send generation params where that endpoint reads them.
//
// The request was POSTed to the OpenAI-compatible /v1/chat/completions route,
// which ignores the `options` object and has no num_ctx equivalent, so NEITHER
<<<<<<< HEAD
<<<<<<< HEAD
// temperature: 0.4 NOR num_ctx reached the model — every eval ran at the
=======
// temperature: 0.4 NOR num_ctx: 32768 reached the model — every eval ran at the
>>>>>>> 01b0f77d (chore: auto-update system files to v1.27.0)
=======
// temperature: 0.4 NOR num_ctx reached the model — every eval ran at the
>>>>>>> 0487963b (chore: auto-update system files to v1.38.0)
// server default temperature and a 2048-token context that silently truncated
// the prompt. This drives the real CLI against a mock Ollama that captures the
// request, asserting the endpoint and the params, and that the native response
// shape ({message:{content}}) is parsed.
import { createServer } from 'http';
<<<<<<< HEAD
import { listenOnSafePort } from './helpers/listen-safe-port.mjs';
=======
>>>>>>> 01b0f77d (chore: auto-update system files to v1.27.0)
import { execFile } from 'child_process';
import { join } from 'path';
import { pass, fail, NODE, ROOT } from './helpers.mjs';

console.log('\nollama-eval.mjs — calls native /api/chat with options (temperature + num_ctx)');

const captured = { path: null, body: null };
const server = createServer((req, res) => {
  let raw = '';
  req.on('data', (c) => (raw += c));
  req.on('end', () => {
    captured.path = req.url;
    try { captured.body = JSON.parse(raw); } catch { captured.body = null; }
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 0487963b (chore: auto-update system files to v1.38.0)
    // Native /api/chat shape (NOT OpenAI choices[]). Since #3921 the request sets
    // stream:true, so the reply is newline-delimited JSON rather than one body.
    res.writeHead(200, { 'Content-Type': 'application/x-ndjson' });
    res.end([
      { model: 'test', message: { role: 'assistant', content: 'Evaluation.\nVERDICT: 4/5 — solid fit' }, done: false },
      { model: 'test', message: { role: 'assistant', content: '' }, done: true, prompt_eval_count: 1234, eval_count: 56 },
    ].map((c) => JSON.stringify(c)).join('\n') + '\n');
<<<<<<< HEAD
  });
});

await listenOnSafePort(server);
=======
    // Native /api/chat shape (NOT OpenAI choices[]).
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      model: 'test',
      message: { role: 'assistant', content: 'Evaluation.\nVERDICT: 4/5 — solid fit' },
      done: true,
      prompt_eval_count: 1234,
      eval_count: 56,
    }));
=======
>>>>>>> 0487963b (chore: auto-update system files to v1.38.0)
  });
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
>>>>>>> 01b0f77d (chore: auto-update system files to v1.27.0)
const port = server.address().port;

const done = new Promise((resolve) => {
  execFile(
    NODE,
    [join(ROOT, 'ollama-eval.mjs'), '--url', `http://127.0.0.1:${port}`, '--no-save', 'Some job description text.'],
<<<<<<< HEAD
<<<<<<< HEAD
    // num_ctx follows OLLAMA_NUM_CTX since #3920. Pin it so this assertion tests the
    // request plumbing rather than whatever the developer's .env happens to set.
    { timeout: 30000, env: { ...process.env, OLLAMA_NUM_CTX: '32768' } },
=======
    { timeout: 30000 },
>>>>>>> 01b0f77d (chore: auto-update system files to v1.27.0)
=======
    // num_ctx follows OLLAMA_NUM_CTX since #3920. Pin it so this assertion tests the
    // request plumbing rather than whatever the developer's .env happens to set.
    { timeout: 30000, env: { ...process.env, OLLAMA_NUM_CTX: '32768' } },
>>>>>>> 0487963b (chore: auto-update system files to v1.38.0)
    (err, stdout, stderr) => resolve({ err, stdout, stderr }),
  );
});
const { stdout, stderr } = await done;
server.close();

if (captured.path === '/api/chat') pass('POSTs to the native /api/chat endpoint');
else fail(`expected /api/chat, got ${captured.path}`);

const opts = captured.body?.options ?? {};
if (opts.num_ctx === 32768) pass('sends options.num_ctx = 32768');
else fail(`options.num_ctx missing/wrong: ${JSON.stringify(opts)}`);
if (opts.temperature === 0.4) pass('sends options.temperature = 0.4');
else fail(`options.temperature missing/wrong: ${JSON.stringify(opts)}`);

if (/VERDICT:\s*4\/5/.test(stdout + stderr)) pass('parses the native {message:{content}} response');
else fail(`native response not parsed. tail: ${(stdout + stderr).trim().split('\n').pop()}`);
