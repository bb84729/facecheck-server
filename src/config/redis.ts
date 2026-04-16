import { Redis } from "ioredis";

const redis = new Redis(process.env.REDIS_URL as string);

redis.on("connect", () => {
  console.log("Redis Connected");
});

redis.on("error", (err) => {
  console.error("Redis connection error:", err);
});

export default redis;
