import { loadEnv, mergeConfig, type Plugin } from 'vite';
import base from './vite.config';

// Sandbox-only: serve the Vercel function api/upload-to-pinata.ts from the dev server.
function devApi(): Plugin {
  return {
    name: 'dev-api',
    configureServer(server) {
      const env = loadEnv('development', process.cwd(), '');
      if (env.PINATA_JWT) process.env.PINATA_JWT ??= env.PINATA_JWT;
      server.middlewares.use('/api/upload-to-pinata', async (req, res) => {
        const chunks: Buffer[] = [];
        for await (const c of req) chunks.push(c as Buffer);
        let body: unknown = {};
        try {
          body = JSON.parse(Buffer.concat(chunks).toString() || '{}');
        } catch {
          body = {};
        }
        const shim = {
          status(code: number) {
            res.statusCode = code;
            return shim;
          },
          json(data: unknown) {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(data));
          },
          send(data: string) {
            res.end(data);
          },
        };
        const mod = await server.ssrLoadModule('/api/upload-to-pinata.ts');
        await mod.default({ method: req.method, body }, shim);
      });
    },
  };
}

export default mergeConfig(base, { server: { allowedHosts: true }, plugins: [devApi()] });
