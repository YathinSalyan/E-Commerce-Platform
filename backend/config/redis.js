const Redis = require('ioredis');

let redis = null;

if (process.env.REDIS_URL) {
  try {
    redis = new Redis(process.env.REDIS_URL, {
      lazyConnect: true,          // Do not auto-connect
      maxRetriesPerRequest: 1,    // Prevent retry loops
      retryStrategy: () => null   // Disable reconnection attempts
    });

    redis.connect()
      .then(() => {
        console.log('✅ Redis connected successfully');
      })
      .catch((err) => {
        console.warn('⚠️ Redis unavailable, caching disabled');
        redis = null;
      });

    redis.on('error', () => {
      // silence repeated errors
    });

  } catch (error) {
    console.warn('⚠️ Redis setup failed, caching disabled');
    redis = null;
  }
} else {
  console.log('ℹ️ REDIS_URL not set, caching disabled');
}

// ---------------- CACHE HELPERS ----------------

const getCache = async (key) => {
  if (!redis) return null;
  try {
    const data = await redis.get(key);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

const setCache = async (key, value, expireSeconds = 3600) => {
  if (!redis) return false;
  try {
    await redis.set(key, JSON.stringify(value), 'EX', expireSeconds);
    return true;
  } catch {
    return false;
  }
};

const deleteCache = async (key) => {
  if (!redis) return false;
  try {
    await redis.del(key);
    return true;
  } catch {
    return false;
  }
};

module.exports = {
  redis,
  getCache,
  setCache,
  deleteCache
};
