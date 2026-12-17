// Deterministic, local simulations. No payment provider, database or queue is contacted.
export type Snapshot = {
  nodes: [string, string, string];
  title: string;
  detail: string;
  log: string;
  next: string;
};
export type Scenario = {
  label: string;
  title: string;
  intro: string;
  lanes: [string, string, string];
  steps: Snapshot[];
};

export const scenarios: Scenario[] = [
  {
    label: "Booking",
    title: "Who gets the last ticket?",
    intro:
      "At KraftMyEvent, I used MySQL transactions and row-level locks to prevent overselling. Follow two customers trying to reserve the same ticket.",
    lanes: ["Request A", "MySQL", "Request B"],
    steps: [
      {
        nodes: ["Ready", "1 ticket", "Ready"],
        title: "Two requests, one ticket",
        detail:
          "Both customers see availability. The decisive check happens inside a transaction, after acquiring the lock.",
        log: "Inventory · 1 remaining",
        next: "Start both requests",
      },
      {
        nodes: ["Holding lock", "Locked", "Waiting"],
        title: "A locks the inventory row",
        detail:
          "A reads the remaining quantity with SELECT … FOR UPDATE. B tries the same locking read and waits for A to finish.",
        log: "A · row locked / B · waiting",
        next: "Confirm booking A",
      },
      {
        nodes: ["Booked", "0 tickets", "Checking"],
        title: "A commits the booking",
        detail:
          "A records the reservation and decrements inventory together. Committing releases the lock. B can now read the current quantity.",
        log: "A · COMMIT / remaining = 0",
        next: "Check booking B",
      },
      {
        nodes: ["Booked", "0 tickets", "Sold out"],
        title: "One ticket, one booking",
        detail:
          "B sees zero, ends its transaction and returns sold out. If A had rolled back, B could have reserved the ticket instead.",
        log: "B · no booking created",
        next: "Replay demo",
      },
    ],
  },
  {
    label: "Webhooks",
    title: "What if a payment arrives twice?",
    intro:
      "A payment provider may retry a webhook when an acknowledgement gets lost. Follow one signed payment event through two deliveries.",
    lanes: ["Provider", "Handler", "Ledger"],
    steps: [
      {
        nodes: ["evt_42", "Ready", "0 credits"],
        title: "One payment, one event",
        detail:
          "The provider has already captured the payment. The handler needs to credit the order once, even if the notification repeats.",
        log: "payment.captured · evt_42",
        next: "Deliver webhook",
      },
      {
        nodes: ["Sent", "Verified", "0 credits"],
        title: "Verify the delivery",
        detail:
          "Check the signature against the raw request body, then match the payment, amount and currency to the order. A valid signature alone cannot detect a retry.",
        log: "evt_42 · signature valid",
        next: "Commit credit",
      },
      {
        nodes: ["Timeout", "Committed", "1 credit"],
        title: "The response gets lost",
        detail:
          "A single transaction inserts a unique provider and event ID and credits the order. The commit succeeds, but the provider never receives the response.",
        log: "COMMIT · acknowledgement lost",
        next: "Retry same event",
      },
      {
        nodes: ["200 OK", "Duplicate", "1 credit"],
        title: "Two deliveries, one credit",
        detail:
          "After verification, the same unique key conflicts. The handler skips the credit and acknowledges success. A separate unique payment ID can guard against different events for the same capture.",
        log: "evt_42 · already processed / 200",
        next: "Replay demo",
      },
    ],
  },
  {
    label: "Redis cache",
    title: "When should the feed refresh?",
    intro:
      "Read a village feed through a Redis cache. Advance the simulated clock, then publish an update to see why expiration and invalidation solve different problems.",
    lanes: ["Feed API", "Redis", "DB reads"],
    steps: [
      {
        nodes: ["Ready", "Empty", "0"],
        title: "Start with a cold cache",
        detail:
          "This example stores one village’s feed for 30 seconds. The clock moves only when you advance it.",
        log: "t+00s · village:7:feed",
        next: "Read feed",
      },
      {
        nodes: ["Miss", "TTL 30s", "1"],
        title: "Fetch and cache the result",
        detail:
          "Redis has no entry. The API reads version 1 from PostgreSQL, caches it with a 30-second expiry and returns the feed.",
        log: "MISS · SET feed v1 EX 30",
        next: "Read after 5s",
      },
      {
        nodes: ["Hit", "TTL 25s", "1"],
        title: "Serve a cached read",
        detail:
          "Five seconds later, Redis returns version 1 without another database query. This read leaves the original expiry in place.",
        log: "t+05s · HIT / v1",
        next: "Advance 25s",
      },
      {
        nodes: ["Idle", "Expired", "1"],
        title: "The TTL runs out",
        detail:
          "At 30 seconds the entry is no longer available. Expiration alone does not issue a database query.",
        log: "t+30s · key expired",
        next: "Read again",
      },
      {
        nodes: ["Miss", "TTL 30s", "2"],
        title: "Rebuild the cache",
        detail:
          "The next read reloads version 1 and starts a fresh TTL. What if a new post arrives before those 30 seconds pass?",
        log: "MISS · cache refilled / v1",
        next: "Publish a post",
      },
      {
        nodes: ["Write", "Deleted", "2"],
        title: "Invalidate after the write",
        detail:
          "The new post commits to PostgreSQL. The API removes the old feed key immediately instead of waiting for its TTL.",
        log: "COMMIT v2 · DEL feed",
        next: "Load updated feed",
      },
      {
        nodes: ["Miss", "TTL 30s", "3"],
        title: "Readers see the new post",
        detail:
          "The empty key triggers a fresh query for version 2. Subsequent reads can use the updated cache.",
        log: "MISS · SET feed v2 EX 30",
        next: "Replay demo",
      },
    ],
  },
  {
    label: "BullMQ jobs",
    title: "What if a notification fails?",
    intro:
      "Move a booking confirmation to a background worker. Watch the queue handle a temporary provider failure while the booking stays confirmed.",
    lanes: ["Booking API", "Queue", "Worker"],
    steps: [
      {
        nodes: ["Confirmed", "Empty", "Idle"],
        title: "Separate booking and delivery",
        detail:
          "The booking is saved. Email delivery can run independently, without holding the customer’s request open.",
        log: "booking_17 · confirmed",
        next: "Queue notification",
      },
      {
        nodes: ["Returned", "Waiting", "Idle"],
        title: "Hand the work to BullMQ",
        detail:
          "The API adds a confirmation job to the Redis-backed queue and returns. This example allows two attempts with a five-second delay.",
        log: "job_17 · queued / attempts = 2",
        next: "Run worker",
      },
      {
        nodes: ["Returned", "Active", "Attempt 1"],
        title: "A worker picks up the job",
        detail:
          "The worker sends a delivery request using a stable idempotency key. The provider is temporarily unavailable.",
        log: "job_17 · provider returned 503",
        next: "Schedule retry",
      },
      {
        nodes: ["Returned", "Delayed", "Backoff"],
        title: "Wait before trying again",
        detail:
          "The worker throws a retryable error. BullMQ delays the job so the worker can process other work during the backoff.",
        log: "job_17 · retry in 5s",
        next: "Retry after 5s",
      },
      {
        nodes: ["Returned", "Completed", "Sent"],
        title: "Deliver without rebooking",
        detail:
          "The second attempt succeeds using the same delivery key. If this attempt failed, the job would move to the failed set for investigation.",
        log: "job_17 · attempt 2 succeeded",
        next: "Replay demo",
      },
    ],
  },
];
