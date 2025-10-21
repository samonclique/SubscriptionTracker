import { shield, detectBot, tokenBucket } from "arcjet";

const arcjetConfig = {
  rules: [
    // Block requests from known bad user agents (bots, scrapers, etc.)
    shield({
      mode: "block",
      blockDuration: 60 * 15, // Block for 15 minutes
        userAgents: [
        /curl/i,
        /python-requests/i,
        /wget/i,
        /java/i,
        /scrapy/i,
        /httpclient/i,
        /libwww-perl/i,
        /php/i,
        /go-http-client/i,
        /axios/i,
        /postmanruntime/i,
      ],
    }),
    // Detect and block requests with suspicious patterns
    detectBot({
      mode: "block",
        blockDuration: 60 * 15, // Block for 15 minutes
        sensitivity: "high",
        threshold: 5, // Number of suspicious requests before blocking
        timeWindow: 60, // Time window in seconds
    }),
    // Rate limiting: limit to 100 requests per minute per IP
    tokenBucket({
      mode: "throttle",
        tokensPerInterval: 100,
        interval: "minute",
        bucketSize: 200, // Allow some burst
    }),
  ],
};


export default arcjetConfig;