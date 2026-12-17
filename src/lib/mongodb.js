import dns from 'node:dns';
import mongoose from 'mongoose';

const globalForMongoose = globalThis;

if (!globalForMongoose._mongooseCache) {
  globalForMongoose._mongooseCache = { conn: null, promise: null };
}

export function isMongoConfigured() {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim());
}

async function resolveSrvUriWithPublicDns(srvUri) {
  const parsed = new URL(srvUri);
  const resolver = new dns.promises.Resolver();
  resolver.setServers(['8.8.8.8', '1.1.1.1']);

  const [srvRecords, txtRecords] = await Promise.all([
    resolver.resolveSrv(`_mongodb._tcp.${parsed.hostname}`),
    resolver.resolveTxt(parsed.hostname).catch(() => []),
  ]);

  if (!srvRecords || srvRecords.length === 0) {
    throw new Error(`No SRV records found for ${parsed.hostname}`);
  }

  const hosts = srvRecords.map((r) => `${r.name}:${r.port}`).join(',');
  const params = new URLSearchParams();

  for (const chunks of txtRecords) {
    const txt = chunks.join('');
    for (const [k, v] of new URLSearchParams(txt).entries()) {
      params.set(k, v);
    }
  }

  for (const [k, v] of parsed.searchParams.entries()) {
    params.set(k, v);
  }

  if (!params.has('ssl') && !params.has('tls')) {
    params.set('ssl', 'true');
  }

  const auth = parsed.username
    ? `${parsed.username}${parsed.password ? `:${parsed.password}` : ''}@`
    : '';
  const dbPath = parsed.pathname && parsed.pathname !== '/' ? parsed.pathname : '/';
  const query = params.toString();

  return `mongodb://${auth}${hosts}${dbPath}${query ? `?${query}` : ''}`;
}

async function connectWithFallback(uri) {
  const options = {
    bufferCommands: false,
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 8000,
  };

  try {
    return await mongoose.connect(uri, options);
  } catch (err) {
    const isSrvDnsError =
      uri.startsWith('mongodb+srv://') &&
      /querySrv|EREFUSED|ECONNREFUSED|ENOTFOUND|ETIMEOUT|ESERVFAIL/i.test(err?.message || '');

    if (!isSrvDnsError) {
      throw err;
    }

    const directUri = await resolveSrvUriWithPublicDns(uri);
    return mongoose.connect(directUri, options);
  }
}

export async function connectDB() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not configured.');
  }

  const cache = globalForMongoose._mongooseCache;
  if (cache.conn) {
    return cache.conn;
  }

  if (!cache.promise) {
    cache.promise = connectWithFallback(uri).then((m) => m);
  }

  try {
    cache.conn = await cache.promise;
  } catch (err) {
    cache.promise = null;
    throw err;
  }

  return cache.conn;
}
