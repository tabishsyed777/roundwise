window.PRACTICE = {
  "AI Engineer": [
    {
      "title": "A convincing answer with the wrong date",
      "question": "A support assistant cites a real policy but gives a 30-day return window instead of seven days. Would you retrain the model?",
      "answer": "First inspect what the model saw. If an expired translation outranks the active policy, filter by the applicable date, product and region before ranking. Check both the number and the cited version.",
      "follow": "What if the applicable purchase date is unknown?",
      "reply": "Ask for the date. If the correct policy still cannot be established, flag the uncertainty and offer a human review."
    },
    {
      "title": "The accuracy trap",
      "question": "Of 10,000 transactions, 100 are fraudulent. A model catches 80 and raises 120 false alarms. Is it better than one that always predicts a legitimate transaction?",
      "answer": "The baseline gets 99% accuracy and catches no fraud. The new model has 40% precision and 80% recall. Its accuracy is 98.6%. The value depends on the relative cost of missed fraud and false alarms.",
      "follow": "What if only 100 alerts can be reviewed?",
      "reply": "Rank alerts and measure how many confirmed frauds appear in the first 100 on a held-out period. The original 200 alerts alone cannot tell us that."
    },
    {
      "title": "The base-rate fallacy",
      "question": "A detector catches 90% of attacks and flags 5% of harmless prompts. Attacks are 1% of traffic. How often is an alert a real attack?",
      "answer": "In 10,000 prompts expect 100 attacks, of which 90 trigger alerts. Of 9,900 harmless prompts, 495 trigger alerts. Only 90 of 585 alerts are real attacks, about 15.4%.",
      "follow": "Why does a sensitive detector give so many false alarms?",
      "reply": "There are 99 harmless prompts for every attack. Even a small false-positive rate applied to that much larger group can dominate the alert queue."
    },
    {
      "title": "Inference costs",
      "question": "A service handles 100,000 tickets daily. Each uses 1,200 input tokens at $0.15 per million and 200 output tokens at $0.60 per million. Estimate a 30-day bill.",
      "answer": "Three million requests consume 3,600 million input tokens and 600 million output tokens. Input costs $540 and output costs $360. Total cost is $900 before retries or discounts.",
      "follow": "What if 700 input tokens per request receive a 50% discount?",
      "reply": "The discount applies to 2,100 million tokens. At $0.075 savings per million that saves $157.50, leaving $742.50."
    }
  ],
  "Machine Learning Engineer": [
    {
      "title": "Class Imbalance and Alert Precision",
      "question": "A UPI fraud model scores 10000 daily transactions with 100 frauds (1 percent). Model A predicts legit always; Model B catches 80 frauds and raises 120 false alarms. Which metric should decide deployment and why not accuracy?",
      "answer": "I would choose the model that catches the most fraud within the review budget. Model A misses every fraud. For B, I would report the share of alerts that are real and the share of actual frauds found, then evaluate the ranking at the daily cutoff.\n\nTP is 80, FN is 20, FP is 120, TN is 9780. Accuracy is 9860/10000 = 98.6 percent. Precision is 80/200 = 40 percent. Recall is 80/100 = 80 percent. F1 is 2*0.4*0.8/1.2 = 0.533. F2 is 5*0.4*0.8/2.4 = 0.667. FPR is 120/9900 = 1.21 percent.",
      "follow": "What if the ops team can manually review only 100 alerts per day?",
      "reply": "Switch to top-capacity ranking metrics Precision@100 and Recall@100, auditing probability ties at the 100th rank cutoff."
    },
    {
      "title": "Asymmetric Expected Cost Threshold",
      "question": "False negative fraud costs Rs 10000 and false positive friction costs Rs 200. A calibrated model outputs probability 0.03 for a payment. Should you block or allow under expected cost?",
      "answer": "I compare expected cost of allowing versus blocking directly rather than defaulting to threshold 0.5. At 3 percent fraud risk, blocking beats allowing because missed fraud is fifty times costlier than a false alarm.\n\nAllow cost is 0.03*10000 = Rs 300. Block cost is 0.97*200 = Rs 194. Blocking saves Rs 106 per similar payment. Break-even threshold is Cfp/(Cfp+Cfn) = 200/10200 = 0.0196 (1.96 percent).",
      "follow": "What if manual review costs Rs 80 and resolves the case with zero false positive loss?",
      "reply": "Introduce a review band where Rs 80 is cheaper than allowing (p above 80/10000 = 0.8 percent) and cheaper than blocking (200*(1-p) above 80, so p below 60 percent), assuming manual review yields zero false-positive loss."
    },
    {
      "title": "Preprocessing Data Leakage Audit",
      "question": "A credit-risk notebook runs StandardScaler and TF-IDF on all 50000 rows, splits 80/20 randomly, and reports 0.94 F1. Production drops to 0.71 F1. What broke and how do you fix it?",
      "answer": "Global fitting leaks test mean, variance, and rare vocabulary into training folds, inflating offline scores. Random splitting also leaks future macro trends. I move all transforms inside a sklearn Pipeline fit strictly on training folds and switch to chronological splitting.\n\nWith 50000 time-ordered rows, train uses rows 0-39999, validation uses 40000-44999, test uses 45000-49999. Pipeline fits scaler and vectorizer on train only, then calls transform on validation and test. Expected F1 drops realistically from 0.94 to 0.74 before tuning.",
      "follow": "What if the same borrower has four loan applications spread across the dataset?",
      "reply": "Use GroupKFold or group-aware chronological split keyed by borrower_id so all four applications stay inside the same fold."
    },
    {
      "title": "Delayed Label Bias in Fraud",
      "question": "Fraud chargebacks take 45 days to arrive. Your model is retrained weekly using all recent transactions labelled fraud if chargeback occurred, else legit. Why does recall collapse on recent weeks?",
      "answer": "Treating immature recent transactions as legit creates false negatives in training data, teaching the model that the newest fraud patterns are safe. I apply a maturity window matching the chargeback delay and monitor early leading proxy signals separately.\n\nSuppose 1000 transactions occurred 5 days ago with 20 true frauds, only 3 reported yet. Naive labelling marks 17 real frauds as legit, cutting observed fraud rate from 2.0 percent to 0.3 percent. Filtering to age >= 45 days restores the 2.0 percent prior.",
      "follow": "What if you exclude the latest 45 days completely during a sudden new attack wave?",
      "reply": "Keep mature labels for supervised loss, add a high-precision rule layer or analyst-reviewed rapid queue for the last 7 days, and weight mature-but-fresh examples slightly higher."
    },
    {
      "title": "Probability Calibration and Brier Score",
      "question": "A churn model achieves 0.92 ROC-AUC, yet among users predicted at 0.80 probability only 55 percent churn. How do you diagnose and fix this without losing ranking power?",
      "answer": "High AUC only proves ranking order, not trustworthy probabilities. That 25-point gap breaks expected-value retention offers. I plot a reliability diagram, compute Brier score and ECE, and apply monotonic temperature or Platt scaling on a held-out calibration split.\n\nFor three users with probs 0.9, 0.2, 0.8 and outcomes 1, 0, 1, Brier score is (0.01+0.04+0.04)/3 = 0.030. A wrong confident 0.9 on y=0 costs 0.81 versus 0.25 for 0.5. Monotonic scaling lowers log-loss while leaving ROC-AUC unchanged.",
      "follow": "What if your calibration split contains only 120 labelled rows?",
      "reply": "Avoid non-parametric isotonic regression on 120 rows because it overfits steps; use 1-parameter temperature scaling or 2-parameter Platt scaling instead."
    },
    {
      "title": "Bayes Base-Rate Fallacy in Screening",
      "question": "A rare defect affects 1 percent of manufactured chips. An ML vision model has 90 percent sensitivity and 95 percent specificity. If the model flags a chip, what is the chance it is truly defective?",
      "answer": "Only about 15.4 percent, not 90 percent. Because 99 percent of chips are healthy, a 5 percent false-positive rate creates far more false alarms than real detections. I explain this using natural frequencies per 10000 chips before suggesting thresholds.\n\nPer 10000 chips: 100 defective yield 90 TP and 10 FN. 9900 good yield 495 FP and 9405 TN. Total flags = 90+495 = 585. Posterior P(defect given flag) = 90/585 = 0.1538 (15.38 percent).",
      "follow": "What if prevalence rises to 10 percent on a degraded assembly line?",
      "reply": "At 10 percent prevalence: 1000 defective give 900 TP; 9000 good give 450 FP. Total flags = 1350. Posterior jumps to 900/1350 = 66.67 percent."
    },
    {
      "title": "Offline vs Online Feature Skew",
      "question": "An e-commerce click model trains using pandas rolling averages and serves using Go SQL queries. Offline AUC is 0.86, live AUC is 0.72 with no server errors. Where do you look first?",
      "answer": "I suspect training-serving skew where offline and online pipelines define timestamps, NULL defaults, or rounding differently. I sample 200 live request IDs, replay them through the offline feature builder, and assert exact per-feature parity before touching hyperparameters.\n\nSuppose offline computes 7d spend with inclusive window [T-7d, T] returning Rs 2400, while online uses [T-7d, T) excluding the current minute and fills missing with -1 instead of 0. Even a 10 percent feature mismatch drops AUC sharply.",
      "follow": "What if the difference only affects users in IST timezone between midnight and 5:30 AM?",
      "reply": "That IST 00:00-05:30 window equals UTC 18:30-24:00 previous day, revealing a UTC versus IST date-boundary truncation mismatch between batch Spark and online Go."
    },
    {
      "title": "Baseline First Before Deep Learning",
      "question": "A logistics team proposes a transformer to predict delivery delays from 18 tabular columns (distance, pincode, weight, hour). Only 25000 labelled rows exist. How do you scope iteration one?",
      "answer": "I start with a simple rule baseline (historical pincode-hour median), then a tuned LightGBM model on clean time-split features. On 25000 tabular rows with missing values and threshold rules, gradient boosted trees beat deep nets faster and cheaper to serve.\n\nBaseline median MAE might be 48 min. Linear regression with log1p(distance) hits 39 min. LightGBM with route lag features hits 26 min in 30 seconds on CPU at 1 ms p99 latency.",
      "follow": "What if delivery routes include raw free-text driver notes for 40 percent of orders?",
      "reply": "Keep LightGBM as the core tabular predictor and extract compact TF-IDF SVD or frozen mini-embedding features only for the 40 percent rows with notes plus a has_note flag."
    },
    {
      "title": "Bias Variance and Learning Curves",
      "question": "A housing price regressor scores RMSE Rs 1.2 lakh on train and Rs 9.8 lakh on validation. Would doubling training rows alone fix it? Compare with Rs 8.9 lakh train and Rs 9.1 lakh validation.",
      "answer": "Train 1.2 versus val 9.8 is classic high variance (overfitting), where more diverse data and regularization both help. Train 8.9 versus val 9.1 is high bias (underfitting), where more rows do little until model capacity or features improve.\n\nFor overfitting gap 8.6 lakh, lowering max_depth from 12 to 6 raises train RMSE slightly to 3.8 lakh but drops val RMSE from 9.8 to 4.9 lakh, shrinking the generalization gap to 1.1 lakh.",
      "follow": "What if the model is a 12-level deep decision tree with min_samples_leaf equal to 1?",
      "reply": "Setting min_samples_leaf=1 lets leaves memorize single homes. Raising it to 20 forces each leaf to average 20 transactions, cutting variance immediately."
    }
  ],
  "Frontend Engineer": [
    {
      "title": "Stale Search Response Race Condition",
      "question": "A product search input fires fetch on every keystroke. User types \"ph\" (slow 900 ms) then \"phone\" (fast 120 ms). Old results for \"ph\" arrive last and overwrite \"phone\". How do you fix it cleanly?",
      "answer": "I cancel stale requests with AbortController inside effect cleanup and also track a monotonic requestId guard so late resolutions can never overwrite newer state. Debouncing 200 ms cuts unnecessary load without masking the race itself.\n\nt=0ms send req#1 (\"ph\"). t=100ms abort req#1 and send req#2 (\"phone\"). t=220ms req#2 resolves -> UI renders \"phone\". t=900ms req#1 aborts silently (ignore AbortError), keeping \"phone\" intact.",
      "follow": "What if the user clears the input completely while a request is still in flight?",
      "reply": "When query becomes empty, abort any in-flight request immediately, increment requestId, reset results to empty synchronously, and avoid rendering a stale loading spinner."
    },
    {
      "title": "Accessible Modal Dialog Focus Trap",
      "question": "You build a confirmation modal for deleting a UPI mandate. Keyboard-only users tab right behind the backdrop into hidden buttons, and Escape does nothing. List the exact accessibility contract.",
      "answer": "A dialog must set role=\"dialog\", aria-modal=\"true\", and aria-labelledby pointing to its title. On open, move focus inside; trap Tab and Shift+Tab strictly between the first and last focusable descendants; close on Escape; and restore focus to the trigger element.\n\nFocusable list [Close, Cancel, Confirm]. At Confirm, Tab wraps to Close. At Close, Shift+Tab wraps to Confirm. Pressing Escape fires onClose() and calls triggerRef.current?.focus(). Background carries aria-hidden or inert.",
      "follow": "What if the user opens the modal from a button halfway down a 50-row table and closes it?",
      "reply": "Store document.activeElement in a ref before mounting the modal. Even after table re-render, restore focus using the row ID selector fallback if the node moved."
    },
    {
      "title": "React Key Bug in Dynamic Lists",
      "question": "A form lists editable coupon rows using array index as key. Deleting row 0 shifts row 1 upward, but row 0's typed discount text stays stuck inside the wrong row. Why?",
      "answer": "React reconciles sibling elements by key. Using index keeps key=\"0\" mounted when row 0 is deleted, so React reuses that DOM input and its uncontrolled internal state for the new item occupying index 0. Use a stable unique item ID instead.\n\nInitial: [id:A text=\"10\", id:B text=\"25\"]. With index keys, deleting A leaves index 0 holding A's stale DOM state beside B's props. With id keys, React unmounts key=\"A\" completely and preserves key=\"B\" with \"25\".",
      "follow": "What if you generate key={Math.random()} inside render to make keys unique?",
      "reply": "Math.random() generates brand-new keys every render, forcing React to destroy and recreate every DOM node on every keystroke — wiping input focus and killing performance."
    },
    {
      "title": "Core Web Vitals LCP Diagnosis",
      "question": "A mobile commerce page in India on 4G has LCP 4.8s (target <= 2.5s). DevTools shows the hero banner JPEG (850 KB) starts downloading only after a 600 KB JS bundle parses. How do you cut LCP in half?",
      "answer": "The browser preload scanner cannot discover a JS-triggered image until script execution finishes. I inline critical CSS, render the hero img in initial HTML with fetchpriority=\"high\" and loading=\"eager\", convert to AVIF/WebP sized via srcset, and defer non-critical JS.\n\nSave timeline: initial 4.8s -> preload HTML img saves 1.1s JS wait (3.7s) -> compress 850 KB JPEG to 140 KB WebP saves 1.8s on 4G (~1 Mbps) -> LCP drops to ~1.9s.",
      "follow": "What if the hero image is loaded dynamically via a CSS background-image property?",
      "reply": "CSS background images are invisible to the HTML preload scanner. Either switch to an img tag or add <link rel=\"preload\" as=\"image\" href=\"...\"> in document head."
    },
    {
      "title": "Layout Shift CLS Zero Fix",
      "question": "Users accidentally tap \"Cancel Order\" instead of \"Track Order\" because a promotional banner and product image pop in late and push the page down (CLS = 0.28). How do you eliminate CLS?",
      "answer": "Cumulative Layout Shift happens when elements render without reserved geometry. I set explicit width/height or CSS aspect-ratio on all images and ads, reserve a fixed min-height skeleton slot for async banners, and animate transforms instead of top/height properties.\n\nImage intrinsic 1200x800 gets aspect-ratio: 3/2 so layout reserves exact height before bytes arrive. Moving promo banner shift from 0.28 to 0.00 keeps Track Order pixel-stationary during load.",
      "follow": "What if the promo banner height varies across Hindi and English copy?",
      "reply": "Pre-reserve space for the taller localized line count (or render the banner below the fold / as an overlay toast) and use font-display: swap with matched size-adjust fallback metrics."
    },
    {
      "title": "Event Loop Microtask vs Macrotask",
      "question": "Predict the console output order: console.log(\"A\"); setTimeout(() => log(\"B\"), 0); Promise.resolve().then(() => log(\"C\")); log(\"D\"); and explain why a heavy loop freezes clicks.",
      "answer": "JavaScript runs synchronous code first, drains the entire microtask queue (Promises) before painting or taking the next macrotask (setTimeout). Blocking the main thread prevents both timers and input painting until the call stack clears.\n\nOrder: 1. sync \"A\", 2. sync \"D\", 3. microtask \"C\", 4. macrotask \"B\". Output is strictly A, D, C, B. Even setTimeout(0) waits behind every queued microtask.",
      "follow": "What if a Promise chain recursively schedules new microtasks 50000 times?",
      "reply": "Infinite microtask recursion starves rendering and macrotasks completely, freezing the tab far worse than setTimeout. Yield via setTimeout/requestAnimationFrame or move heavy work to a Web Worker."
    },
    {
      "title": "Controlled vs Uncontrolled Form Validation",
      "question": "A checkout form with 20 fields re-renders the entire tree on every keystroke, causing noticeable lag on budget Android phones. Compare controlled state versus uncontrolled refs with schema validation.",
      "answer": "Controlled inputs keep React state as the single source of truth on every keystroke, great for instant cross-field coupling but expensive when lifted high. Uncontrolled inputs (or React Hook Form) read DOM refs on blur/submit, keeping typing smooth at zero parent re-renders.\n\n20 fields in top-level useState trigger 20*15=300 component renders for a 15-char address. Isolating field state or using uncontrolled inputs with Zod onSubmit cuts typing renders from 300 to 0.",
      "follow": "What if the GSTIN field must dynamically enable/disable a Submit button live as the user types?",
      "reply": "Keep the form uncontrolled and subscribe only the Submit button / GSTIN validator to that single field slice (useWatch) so 19 sibling fields never re-render."
    },
    {
      "title": "Slow Network Offline-First Retry UX",
      "question": "On flaky train networks, a user submits an order comment, sees no feedback for 6 seconds, and taps Submit 3 times creating duplicates. Design the loading, error, and idempotent retry states.",
      "answer": "Show immediate submitting feedback, disable duplicate submission while pending, attach a client-generated UUID idempotency key per draft, preserve user text on failure, and offer a clear Retry button reusing that same key.\n\nClick 1 generates key=\"k-9a1\", sets status=\"saving\" (button disabled). Drop after 5s shows banner \"Connection lost. Retry.\" Click Retry re-sends key=\"k-9a1\" so backend returns existing comment instead of creating a duplicate.",
      "follow": "What if the request succeeded server-side right as the mobile connection dropped?",
      "reply": "Because the server returns the original comment for key=\"k-9a1\", retrying safely confirms success and displays the saved record without duplicating."
    },
    {
      "title": "CSS Specificity and Cascade Layers",
      "question": "A button styled with .btn-primary stays grey because a third-party stylesheet declares #app button.secondary { background: grey; }. Compare specificity weights and give a clean fix.",
      "answer": "CSS resolves competing rules by origin/importance, cascade layer, specificity tuple (inline, ID, class/attr/pseudo, element), and source order. An ID selector outranks any number of classes. I wrap vendor CSS in a lower-priority @layer or increase specificity cleanly once.\n\n#app button.secondary has specificity (0,1,1,1). .btn-primary has (0,0,1,0). Even chaining 12 classes (0,0,12,0) loses to one ID. Wrapping vendor rules in @layer vendor lets higher-priority @layer components (or unlayered app styles) win cleanly.",
      "follow": "What if a teammate suggests adding !important to every override across the app?",
      "reply": "Fix by removing the unnecessary ID selector or adopting CSS Modules / @layer ordering so specificity stays flat and predictable."
    }
  ],
  "Backend Engineer": [
    {
      "title": "Preventing Double Charge with Idempotency",
      "question": "A client retries POST /payments after a network timeout, risking charging a customer twice. Design an idempotency mechanism using PostgreSQL.",
      "answer": "I would persist a pending payment and an outbox entry atomically. Enforce uniqueness on the caller and request key, reject mismatched payloads and use a stable key with a gateway that supports idempotency. Commit before making the network call.\n\nWorker A calls the gateway and crashes after a successful debit. Worker B sees the pending payment. It reconciles with the gateway using the original reference and records the receipt. A database constraint alone cannot make a remote debit atomic.",
      "follow": "What if two identical retries arrive at the exact same millisecond on two different API pods?",
      "reply": "Only one insert wins. Return the known receipt for a completed payment or a pending status with a polling URL. Hold an ambiguous gateway outcome for reconciliation before trying another debit."
    },
    {
      "title": "Optimistic vs Pessimistic Seat Locking",
      "question": "Two users click Book on the last remaining cinema seat (available = 1) simultaneously. Compare SELECT FOR UPDATE (pessimistic) versus version-checked UPDATE (optimistic) to prevent overselling.",
      "answer": "Pessimistic locking holds a row lock across the transaction (safe under high contention, risks lock waits/deadlocks if external calls sit inside). Optimistic locking updates WHERE seat_id = X AND status = 'available' AND version = V, checking affected_rows == 1 (fast, lock-free on read).\n\nAtomic conditional UPDATE: UPDATE seats SET status='held', version=version+1 WHERE id=42 AND status='available'; User A gets rowcount=1 (success), User B gets rowcount=0 (sold out, HTTP 409). Zero overselling.",
      "follow": "What if seat inventory drops from 1000 to 0 during a viral IPL ticket drop causing heavy lock contention?",
      "reply": "During massive IPL drops, keep external payment gateways strictly outside DB locks and serialize hot seats via short-lived Redis atomic Lua hold or queue-based admission control."
    },
    {
      "title": "SQL Connection Pool Exhaustion",
      "question": "An API handles 200 RPS smoothly until a downstream SMTP email API slows to 5 seconds, suddenly causing every unrelated endpoint to return 500 timeout errors. Why?",
      "answer": "Holding an open Postgres connection while waiting on a slow external HTTP call exhausts the pool (e.g., max 20 connections). Separate external I/O completely from database transactions and apply tight per-call timeouts.\n\nPool size 20 / 5s hold = max 4 req/sec throughput. Incoming 200 RPS fills all 20 slots in 100 ms, queueing and timing out health checks and login queries.",
      "follow": "How would you make email delivery independent of the request path?",
      "reply": "Emit an email job into an outbox table inside a 5 ms DB txn, commit and release the connection immediately, then let an async worker call SMTP with retry/timeout."
    },
    {
      "title": "Transactional Outbox Pattern",
      "question": "You update order status to PAID in Postgres and publish an OrderPaid event to Kafka. If the pod crashes right between DB commit and Kafka ack, inventory never ships. How do you guarantee atomicity?",
      "answer": "Use the Transactional Outbox pattern: write both the Order row update and an outbox_events row inside one single local Postgres transaction. A separate relay process polls unsent rows (or streams WAL via Debezium), publishes to Kafka, and marks sent.\n\nTxn: BEGIN; UPDATE orders SET status='paid'; INSERT INTO outbox(event_id, payload) VALUES (...); COMMIT. Either both commit or both roll back — zero silent lost events.",
      "follow": "What if the outbox relay worker publishes the message to Kafka and crashes before marking it sent?",
      "reply": "Relay delivers at-least-once: crashing before marking sent duplicates the event on retry. Downstream inventory consumers MUST be idempotent using unique event_id deduplication."
    },
    {
      "title": "Distributed Rate Limiter Token Bucket",
      "question": "Protect a public API at 100 requests per minute per tenant across 10 stateless Node/Go pods without uneven bursting across pods. Pick an algorithm and data store.",
      "answer": "A centralized Redis Token Bucket (executed atomically via Lua script) shares accurate state across all 10 pods while allowing controlled short bursts. Store tokens and last_refill_ts per tenant_id, refilling smoothly at 100/60 tokens per second.\n\nBucket cap=20, refill=1.67/s. Client sends 20 instant requests (all pass, tokens=0). 21st immediate request returns 429 with Retry-After: 1s. After 3s, 5 tokens refill cleanly.",
      "follow": "What if Redis goes temporarily unreachable for 10 seconds?",
      "reply": "Fail-open with a conservative local in-memory per-pod fallback limiter (e.g., 10 req/min/pod) so a Redis blip never takes down valid traffic or leaves the API totally unprotected."
    },
    {
      "title": "Database Index Design Composite Order",
      "question": "Queries run WHERE tenant_id = ? AND status = ? ORDER BY created_at DESC LIMIT 20. Your table has 20 million rows and single-column indexes on each field separately. Why is it slow?",
      "answer": "Single-column indexes force Postgres to scan, bitmap-combine, or sort huge intermediate sets. A composite B-tree index following the Equality-Sort-Range rule on (tenant_id, status, created_at DESC) jumps directly to the first 20 matching rows in index order with zero sort step.\n\nEXPLAIN ANALYZE drops from Seq Scan / Sort (1800 ms, 400k buffers) to Index Scan (0.8 ms, 6 buffers) reading strictly 20 entries.",
      "follow": "What if tenant_id has only 2 distinct values while status has 100 distinct values?",
      "reply": "With only 2 tenants and 100 statuses, place the equality columns in either order first (both are equality checks), keeping created_at DESC strictly last for ordered LIMIT; consider partial index if querying only status='pending'."
    },
    {
      "title": "Offset vs Cursor Keyset Pagination",
      "question": "Paginating GET /orders?page=5000&limit=20 takes 4 seconds and duplicates/skips rows whenever new orders insert. Fix both speed and consistency.",
      "answer": "OFFSET 100000 forces Postgres to read and discard 100000 rows every request. Switch to cursor (keyset) pagination: WHERE (created_at, id) < ($last_ts, $last_id) ORDER BY created_at DESC, id DESC LIMIT 20 backed by index (created_at DESC, id DESC).\n\nPage 1 returns last row (ts='10:05:00', id=902). Page 2 seeks directly via B-tree tuple comparison in ~1 ms regardless of whether you are on page 2 or page 5000, unaffected by new inserts at top.",
      "follow": "What if multiple orders share the exact same created_at timestamp?",
      "reply": "Tuple comparison (created_at, id) < ($ts, $id) guarantees deterministic total ordering even when 50 orders arrive in the same millisecond."
    },
    {
      "title": "N+1 Query Problem Fix",
      "question": "An endpoint returning 50 orders executes 1 query for orders plus 50 separate queries to fetch each order's line items, taking 450 ms. Fix it without exploding response size.",
      "answer": "The N+1 anti-pattern multiplies network round-trips linearly with page size. Replace the loop with a single batched WHERE order_id = ANY($1) query (2 queries total, clean in-memory grouping) or a pre-aggregated JOIN when returning summaries.\n\nBefore: 51 round-trips * 8 ms = 408 ms. After: 1 orders query (8 ms) + 1 batched items query (12 ms) = 20 ms total (20x faster).",
      "follow": "What if an order has 1000 items and you only need item_count and total_amount for the list view?",
      "reply": "For list view summaries, run SELECT order_id, COUNT(*), SUM(qty*price) FROM order_items WHERE order_id = ANY($1) GROUP BY order_id so Postgres aggregates instead of transferring 50000 raw item rows."
    },
    {
      "title": "Cache Stampede Thundering Herd",
      "question": "A hot homepage key expires at 12:00:00 while 500 concurrent requests arrive. All 500 miss Redis simultaneously and slam Postgres, taking the DB down. Give 3 defences.",
      "answer": "Prevent thundering herds with (1) singleflight / distributed mutex so only 1 request recomputes while others wait briefly, (2) stale-while-revalidate (serve slightly stale value while 1 async worker refreshes), and (3) jittered TTLs so keys never expire in lockstep.\n\nKey TTL 300s + random(0, 60s) spreads expirations smoothly. Singleflight collapses 500 identical concurrent misses into 1 DB query (50 ms) and 499 shared cache hits.",
      "follow": "What if the DB query itself fails during a cache refresh?",
      "reply": "Add negative caching (short 30s TTL for confirmed 'not found') and circuit-breaker fallback returning last known stale snapshot with X-Cache: STALE if DB fails."
    }
  ],
  "Full-Stack Engineer": [
    {
      "title": "Shared Contract Schema End-to-End",
      "question": "A React frontend sends phone \"+91 9876543210\" while an Express API expects digits only without spaces, silently breaking signup after a refactor. How do you eliminate contract drift?",
      "answer": "Share one single schema definition (e.g., Zod, OpenAPI, or JSON Schema) across frontend and backend inside a monorepo package or CI-generated client types. Validate strictly at the API boundary so bad payloads fail loudly with typed field errors.\n\nShared schema defines phone: z.string().transform(stripSpaces).regex(/^[6-9]\\d{9}$/). Renaming a field breaks tsc --noEmit in both frontend forms and backend handlers simultaneously before commit.",
      "follow": "What if the API must stay compatible with older iOS apps sending the old nested JSON shape?",
      "reply": "Keep an OpenAPI v1 contract for old iOS clients via a thin compatibility adapter mapping old payloads to the canonical schema, tested with contract snapshots in CI."
    },
    {
      "title": "Session Auth vs Refresh Token Rotation",
      "question": "Build secure login/logout across a React web app and Node API surviving XSS, CSRF, and stolen refresh tokens without forcing users to re-login every 15 minutes.",
      "answer": "Issue a short-lived 10-minute access JWT plus a random opaque refresh token inside an HttpOnly, Secure, SameSite=Lax cookie. Store only the SHA-256 hash of each refresh token in Postgres with a token_family_id, rotating to a fresh token on every renewal.\n\nLogin creates family F1 token T1. Renewal swaps T1 (marked used) -> T2. Replaying already-used T1 flags theft immediately, triggering DELETE WHERE family_id = F1 — logging out both attacker and stolen session cleanly.",
      "follow": "What if an attacker steals a user's old refresh token and replays it 10 minutes later?",
      "reply": "Detecting reuse of a consumed token inside family F1 invalidates the entire family atomically and emails the user a security alert."
    },
    {
      "title": "RBAC Authorization Server-Side Gate",
      "question": "A React dashboard hides the Delete Project button for Viewer roles, yet a Viewer deletes a project using curl DELETE /api/projects/42. Explain the bug and proper RBAC enforcement.",
      "answer": "Client-side UI hiding is strictly UX convenience, never security. Every protected API route must load the authenticated user's roles/org membership from the server session/DB and verify permission AND resource ownership before executing any query.\n\nDELETE /api/projects/:id runs middleware requirePermission('project:delete') AND queries WHERE id = $1 AND org_id = $2. Viewer gets 403 Forbidden; Org A Editor guessing Org B ID gets 404/403 with zero mutation.",
      "follow": "What if an Editor belongs to Org A and guesses a valid project ID belonging to Org B?",
      "reply": "Centralize authorization checks in one policy helper (or Postgres RLS) returning 404 for cross-org probes so attackers cannot even enumerate valid project IDs."
    },
    {
      "title": "Optimistic UI with Conflict Recovery",
      "question": "Two teammates edit the same issue title simultaneously in a collaborative tracker. Alice saves first (v2); Bob's optimistic edit (still based on v1) arrives late. Prevent silent overwrite.",
      "answer": "I would check authorisation and run UPDATE issues SET title = $1, version = version + 1 WHERE id = $2 AND version = $3 RETURNING version. A stale version on an accessible existing record returns a conflict. Preserve the draft for comparison.\n\nAlice PATCH title=\"Login fix\" (v1->v2) succeeds. Bob PATCH title=\"Auth bug\" (expects v1) gets 409 with {current: v2}. UI alerts \"Alice updated this issue — Reload or Reapply\".",
      "follow": "What if Bob only changed the issue status while Alice only changed the issue description?",
      "reply": "Compare base, current and proposed values. Merge the status and description only if their rules permit it, then retry against the current version. Prompt for conflicting edits."
    },
    {
      "title": "Multi-Step Form Draft Persistence",
      "question": "A 5-step loan onboarding wizard loses all user progress when a user accidentally refreshes on step 4 on flaky mobile data. Design resilient draft saving.",
      "answer": "Persist draft state server-side via PATCH /applications/:id/draft with a monotonic version and debounce (e.g., 800 ms + on step change), mirrored to sessionStorage as an instant local backup. Validate strict required fields only on final submit, not draft saves.\n\nStep 2 edits -> local backup saves instantly (0 ms) -> debounced PATCH stores status=\"draft\" step=2 in Postgres. Refresh loads GET /draft restoring exact inputs in ~100 ms.",
      "follow": "What if the user switches from their phone to their laptop halfway through step 3?",
      "reply": "Because the draft lives in Postgres tied to the authenticated user ID, opening the app on a laptop fetches step 3 seamlessly; resolve any multi-device version mismatch via 409 prompt."
    },
    {
      "title": "Real-Time Updates Polling vs SSE vs WS",
      "question": "Pick HTTP polling, Server-Sent Events (SSE), or WebSockets for (a) hourly billing status, (b) live AI text streaming, and (c) collaborative multiplayer whiteboard cursors.",
      "answer": "Use polling for low-frequency status (simple, stateless), SSE for one-way server->client streams (AI tokens, live notifications; native HTTP/2, auto-reconnect, Last-Event-ID), and WebSockets only for low-latency bidirectional bursts (chat presence, collaborative cursors).\n\nAI streaming over SSE sends event: token\\ndata: hello\\n\\n with zero WS upgrade handshake issues. Each notification carries an id: 1042 so reconnect sends Last-Event-ID: 1042 to resume without missed events.",
      "follow": "What if an SSE connection drops after 90 seconds behind a corporate proxy?",
      "reply": "Send lightweight SSE heartbeat comments (\": ping\\n\\n\") every 20 seconds to keep proxies from killing idle connections and honor Last-Event-ID replay from a short Redis/DB window."
    },
    {
      "title": "File Upload Presigned URL Full Flow",
      "question": "Build a complete profile-document upload feature (PDF/PNG up to 10 MB) from React file picker through Express API, object storage, Postgres record, and secure download.",
      "answer": "Client requests POST /uploads/presign with filename + size -> server creates DB row status=\"pending\", returns short-lived presigned PUT URL (max-content-length condition, 5 min expiry) -> browser PUTs directly to S3 -> client notifies POST /uploads/:id/complete -> server verifies HEAD object size/magic bytes before marking \"ready\".\n\nFile 2.4 MB PDF uploads directly to S3 (0 bytes through Node RAM). Download uses a 60s presigned GET URL only after checking user ownership — never exposing a public bucket URL.",
      "follow": "What if a malicious user uploads a 500 MB file disguised with content-type \"image/png\" or skips completion callback?",
      "reply": "Storage policy enforces max bytes during upload (rejects 500 MB at S3 edge), magic-byte inspection verifies real PDF/PNG header async, and a daily cleanup job deletes orphan \"pending\" rows older than 24h."
    },
    {
      "title": "Error Handling Consistent Full-Stack Shape",
      "question": "One endpoint returns {\"msg\":\"bad\"}, another returns plain text \"Error 500\", and the frontend crashes calling err.message.split(). Design a uniform API error envelope.",
      "answer": "Standardize one JSON envelope across every endpoint: {error: {code: \"VALIDATION_ERROR\", message: \"Friendly text\", fieldErrors: {email: \"Invalid email\"}, requestId: \"req_8f2\"}}. Map known domain errors explicitly and catch unknown errors in global middleware returning generic 500 plus requestId.\n\nClient interceptor checks fieldErrors to highlight exact form inputs, maps code=\"RATE_LIMITED\" to retry UX, and displays requestId for support tickets (\"Ref: req_8f2\") while logging full stack server-side.",
      "follow": "What if an unexpected Postgres constraint error leaks internal SQL column names or stack traces?",
      "reply": "Central global error middleware maps Postgres error codes (e.g., 23505 unique -> 409 CONFLICT, 22P02 bad UUID -> 400 INVALID_ID) and logs full internal details correlated strictly by requestId."
    },
    {
      "title": "End-to-End Type Safety with Codegen",
      "question": "Your team has a Python FastAPI backend and a TypeScript React frontend. Keep request/response types synced without rewriting interfaces twice.",
      "answer": "FastAPI auto-generates an OpenAPI 3.1 JSON spec directly from Pydantic models. Add a CI/script step running openapi-typescript to produce src/api/schema.d.ts for React. Any enum/field change breaks frontend tsc immediately.\n\nBackend flips Literal[\"open\",\"done\"] -> Literal[\"open\",\"resolved\"]. Running codegen updates schema.d.ts -> React badge switch fails build pointing directly to the exact unhandled line.",
      "follow": "What if backend changes enum status from \"done\" to \"resolved\" during a sprint?",
      "reply": "Run codegen in CI and assert git diff --exit-code src/api/schema.d.ts so backend PRs cannot merge silently out of sync with the committed spec."
    }
  ],
  "Data Scientist": [
    {
      "title": "Simpson's Paradox in Retention Analysis",
      "question": "After launching a new onboarding flow, overall 30-day retention fell from 72 percent to 58.4 percent. Yet retention rose in both Organic (80 to 83 percent) and Paid (40 to 42 percent) cohorts. How is that mathematically possible?",
      "answer": "That is Simpson's Paradox driven by a sharp customer-mix shift toward Paid users who naturally retain at half the rate of Organic users. Never judge the feature on aggregate retention alone — stratify by channel and check whether the change itself caused the mix shift.\n\nBefore: 80 percent Organic * 80 + 20 percent Paid * 40 = 64 + 8 = 72.0 percent. After: 40 percent Organic * 83 + 60 percent Paid * 42 = 33.2 + 25.2 = 58.4 percent. Every segment improved (+3 pp, +2 pp) while total plunged 13.6 pp.",
      "follow": "What if Paid traffic surged specifically because the new onboarding required a bigger marketing push?",
      "reply": "If onboarding altered signup conversion differently by channel, conditioning naively on channel could hide selection bias; run a randomized A/B test or compute direct standardization against fixed baseline channel weights."
    },
    {
      "title": "A/B Test Sample Size and Power Math",
      "question": "Your product checkout converts at 10 percent. You want to detect a relative 10 percent lift (to 11 percent) with alpha=0.05 (two-sided) and 80 percent power. Roughly how many users per variant do you need?",
      "answer": "Use the two-proportion sample size approximation n ~ 16 * p*(1-p) / delta^2. Power scales inversely with delta squared — halving the minimum detectable effect quadruples required traffic.\n\np=0.10, p*(1-p)=0.09, delta=0.01 (1 pp). n ~ 16 * 0.09 / 0.0001 = 14400 users per variant (28800 total). At 5000 visitors/day, the test needs ~6 days minimum (run full 7-day cycle to cover weekends).",
      "follow": "What if product shrinks the target lift to +0.5 percentage points (10.5 percent) instead?",
      "reply": "Halving delta from 0.01 to 0.005 multiplies n by 4x: 16 * 0.09 / 0.000025 = 57600 per variant (~115200 total, ~23 days)."
    },
    {
      "title": "Sample Ratio Mismatch SRM Check",
      "question": "An A/B test configured as a 50/50 split records 51200 users in Control and 48800 users in Treatment after 1 week. Before reading conversion lift, what do you check?",
      "answer": "That is a severe Sample Ratio Mismatch (SRM) — far beyond random coin-flip noise. Stop reading conversion metrics immediately because assignment bias invalidates causal inference. Audit bucketing logs, bot filters, and app crashes in Treatment.\n\nExpected per arm = 50000. Chi-square = (1200^2)/50000 + (-1200^2)/50000 = 28.8 + 28.8 = 57.6 (1 df, p < 1e-13). Random split variance is sqrt(100000*0.25) = 158 users, so 1200 is a 7.6-sigma failure.",
      "follow": "What if Treatment shows a huge +8 percent conversion lift with p-value 0.0001?",
      "reply": "Do NOT ship. Fix the logging/crash bug and re-run cleanly — missing 2400 users likely skewed Treatment toward higher-end phones with naturally higher conversion."
    },
    {
      "title": "Peeking and Early Stopping Trap",
      "question": "A PM checks an A/B test dashboard every morning for 14 days and wants to stop and ship the moment p < 0.05 appears on Day 3. Why does this break statistical guarantees?",
      "answer": "A fixed-horizon test controls the false-positive rate at the planned analysis. Stopping on the first promising result adds chances to reject a true null. The size of that increase depends on timing, dependence between looks and the stopping rule.\n\nUnder a true null effect (zero real lift), running 14 daily looks gives multiple chances for noise to cross abs(z) > 1.96; peeking inflates Type I error well above the nominal alpha=0.05 budget.",
      "follow": "What if leadership legally must monitor safety guardrails daily and stop early for severe harm?",
      "reply": "Separate safety monitoring from claims of benefit. Agree harm thresholds and escalation steps before launch. Use prespecified sequential boundaries for repeated efficacy decisions and document the actual stopping reason."
    },
    {
      "title": "Multiple Comparisons and P-Hacking",
      "question": "An experiment tests 1 primary metric plus 19 exploratory metrics at alpha=0.05. None of the 20 truly changed, yet 1 metric hits p=0.03. How likely is at least one false positive?",
      "answer": "Probability of zero false positives is 0.95^20 = 0.3585, so the chance of at least one false alarm is 1 - 0.3585 = 64.15 percent. Pre-register one primary decision metric and treat the remaining 19 as exploratory hypotheses needing fresh confirmation.\n\nExpected false positives = 20 * 0.05 = 1.0 by pure chance. Bonferroni sets per-test cutoff alpha/20 = 0.0025 (very conservative, lowers power).",
      "follow": "What if you run Bonferroni correction on all 20 tests to strictly control family-wise error?",
      "reply": "Bonferroni guarantees <= 5 percent chance of ANY false positive across 20 tests, but loses power badly; for exploratory screening prefer Benjamini-Hochberg FDR control (limits expected proportion of false discoveries)."
    },
    {
      "title": "SQL Retention Cohort Calculation",
      "question": "Given table events(user_id, event_date), write PostgreSQL logic computing Day-1, Day-7, and Day-30 user retention by signup cohort month, handling duplicate daily events cleanly.",
      "answer": "First build each user's signup_date = MIN(event_date), deduplicate active dates with DISTINCT (user_id, event_date), then measure days_since = event_date - signup_date. Filter cohort eligibility strictly to users old enough for each window so immature users don't drag retention down artificially.\n\nCohort 2026-01 has 1000 signups. Distinct active at +1d = 420 (42.0 percent), +7d = 210 (21.0 percent), +30d = 120 (12.0 percent). Counting raw events instead of DISTINCT user_id gives >100 percent bogus retention.",
      "follow": "What if you include users who signed up only 10 days ago inside the Day-30 denominator?",
      "reply": "Restrict Day-30 denominator strictly to users with signup_date <= CURRENT_DATE - INTERVAL '30 days' (or compute retention using a clean maturity indicator CASE WHEN signup_date <= ...)."
    },
    {
      "title": "Survivorship Bias in User Analytics",
      "question": "A fintech analyzes \"features used by loyal 12-month customers\" and finds 85 percent set up autopay, concluding autopay causes loyalty. What analytical bias is hiding here?",
      "answer": "Survivorship bias. Studying only survivors ignores everyone who turned on autopay and still churned early. You must examine the full starting cohort (both survivors and churners) before attributing loyalty to a feature.\n\nSuppose 1000 users enabled autopay (850 stayed, 150 churned -> 85 percent retention) vs 1000 without (150 stayed, 850 churned -> 15 percent). Wait — even then check selection bias: already-loyal users choose autopay.",
      "follow": "What if users who tried autopay and hated a failed debit immediately churned in Month 1?",
      "reply": "Compare Month-1 churn rates of autopay adopters vs non-adopters inside the exact same acquisition cohort, and test causality via a randomized autopay-incentive A/B experiment rather than correlation."
    },
    {
      "title": "Mean vs Median on Skewed Revenue",
      "question": "An app reports average daily spend per user jumped from Rs 200 to Rs 350 (+75 percent) after a VIP feature launch. Median spend stayed flat at Rs 180. Should leadership celebrate broad adoption?",
      "answer": "A huge gap between mean (Rs 350) and median (Rs 180) proves extreme right-skew driven by a tiny handful of whales, not typical user uplift. Always inspect quantiles (P25, P50, P75, P90, P99), trimmed means, and fraction of users with spend > 0.\n\n100 users: 99 spend Rs 180 each (Rs 17820) + 1 whale spends Rs 17180 = Rs 35000 total -> mean Rs 350, median Rs 180. Revenue IS genuinely higher, yet 99 percent of users changed zero.",
      "follow": "What if you want to run a hypothesis test comparing the two skewed revenue distributions?",
      "reply": "At N >= 5000 per arm, CLT helps the t-test on means — or better, apply Welch's t-test with CUPED variance reduction, check bootstrap CI on median/P90, and cap/winsorize only as a pre-registered secondary sensitivity check (never silently drop real revenue)."
    },
    {
      "title": "P-Value Misinterpretations Clarified",
      "question": "A stakeholder reads p = 0.03 from an A/B test and says: \"Great, there is a 97 percent probability our feature works, and it only has a 3 percent chance of failing.\" Correct both claims cleanly.",
      "answer": "A p-value does NOT state the probability the hypothesis is true. It states the probability of observing data at least this extreme IF the null hypothesis (zero real effect) were true. It ignores base rate prior odds and says nothing about effect size.\n\nAt N = 1000000 per arm, a tiny +0.02 percent conversion bump (worth Rs 500/month, far less than engineering maintenance cost) easily hits p = 0.001 — statistically significant yet practically useless.",
      "follow": "What is the difference between statistical significance (p < 0.05) and practical business significance?",
      "reply": "Always report the point estimate + 95 percent confidence interval in business units (rupees, orders, minutes) alongside the p-value so teams judge whether the smallest plausible lift justifies shipping cost."
    }
  ],
  "Software Development Engineer": [
    {
      "title": "Two Sum Hash Map Complement",
      "question": "Given unsorted array nums=[2, 11, 7, 15] and target=9, return indices of two elements summing to target in O(n) time. Explain handling duplicate values like [3, 3] target=6.",
      "answer": "Walk once maintaining a hash map of value to index. Before inserting the current number, check if target minus num exists in the map — guaranteeing we never pair an element with itself.\n\ni=0 num=2 need=7 not in map, store {2:0}. i=1 num=11 need=-2, store {2:0, 11:1}. i=2 num=7 need=2 FOUND at index 0 -> return [0, 2]. Time O(n), space O(n).",
      "follow": "What if the input array is already sorted in ascending order and you want O(1) extra space?",
      "reply": "Use two pointers left=0, right=n-1. If sum < target move left++, if sum > target move right--, else return [left, right]. Time O(n), space O(1)."
    },
    {
      "title": "Sliding Window Longest Unique Substring",
      "question": "Given string s=\"abcabcbb\", find the length of the longest substring without repeating characters in O(n) time and O(min(n, alphabet)) space.",
      "answer": "Expand right pointer while tracking each character's last seen index in a hash map. Whenever s[right] appeared inside the current window (last >= left), jump left directly to last + 1 instead of shrinking one by one.\n\n\"a\"(l=0,len=1), \"b\"(2), \"c\"(3), \"a\"(last=0 >= 0 -> l=1, len=3), \"b\"(l=2,3), \"c\"(l=3,3), \"b\"(l=5,2), \"b\"(l=7,1). Max length is 3 (\"abc\").",
      "follow": "What if the string contains full Unicode emojis rather than only ASCII letters?",
      "reply": "A hash map keyed by Unicode codepoint handles arbitrary alphabets seamlessly in O(min(n, U)) space — never hardcode a fixed 26-letter array unless guaranteed lowercase ASCII."
    },
    {
      "title": "Merge Overlapping Intervals Sweep",
      "question": "Given intervals [[1,3],[2,6],[8,10],[15,18]], merge all overlapping intervals and return the minimal sorted list. State time and space complexity.",
      "answer": "Sort intervals by start time in O(n log n), then sweep once appending to result. If next.start <= last.end, extend last.end = max(last.end, next.end); otherwise push a new interval.\n\nSorted: [1,3],[2,6],[8,10],[15,18]. 2 <= 3 merges to [1,6]. 8 > 6 pushes [8,10]. 15 > 10 pushes [15,18]. Result: [[1,6],[8,10],[15,18]]. Time O(n log n), space O(n).",
      "follow": "What if intervals arrive continuously in a stream with frequent overlap queries?",
      "reply": "Maintain a balanced BST (e.g., TreeMap / interval tree) keyed by start time so each insert merges overlapping neighbours in amortized O(log n + merged_count)."
    },
    {
      "title": "Binary Search Boundary Off-by-One",
      "question": "Find the first index where sorted array nums[i] >= target (lower bound) on [1, 2, 2, 2, 5] target=2. Prevent infinite loops and integer overflow.",
      "answer": "Use half-open invariant [lo, hi) with lo=0, hi=len(nums). Compute mid = lo + (hi - lo) // 2. If nums[mid] < target set lo = mid + 1; else set hi = mid. Loop terminates cleanly when lo == hi.\n\nlo=0 hi=5 mid=2 (2>=2 -> hi=2). lo=0 hi=2 mid=1 (2>=2 -> hi=1). lo=0 hi=1 mid=0 (1<2 -> lo=1). Terminates lo=1, first index of 2.",
      "follow": "What if the array is rotated sorted like [4, 5, 6, 7, 0, 1, 2] and you search target=0?",
      "reply": "In a rotated array with distinct values, at least one half [lo..mid] or [mid..hi] is strictly sorted — test if target sits inside the sorted half to discard the other half in O(log n)."
    },
    {
      "title": "LRU Cache O(1) Get and Put",
      "question": "Design an LRU cache with fixed capacity supporting get(key) and put(key, value) both in strict O(1) time. Name the two data structures combined.",
      "answer": "Combine a HashMap (key -> Node pointer) for O(1) lookup with a Doubly Linked List ordered most-recent to least-recent for O(1) move-to-front and tail eviction. Use dummy head/tail sentinel nodes to eliminate null checks.\n\nCapacity 2. Insert A then B. Read A, so B becomes least recent. Insert C and evict B. Index lookup is expected O(1) with a hash map. Unlinking and moving a known node takes O(1).",
      "follow": "What if multiple threads call get and put concurrently on the same cache?",
      "reply": "Wrap mutations in a mutex/RW-lock — or better, shard into 16 independent LRU buckets keyed by hash(key) % 16 to slash lock contention 16x under high concurrency."
    },
    {
      "title": "Graph BFS Shortest Unweighted Path",
      "question": "In a social network graph, find the fewest hops between user A and user B. Why does BFS beat DFS here, and what is the exact time/space complexity?",
      "answer": "BFS explores strictly level-by-level (distance 0, 1, 2...), guaranteeing the very first time we enqueue target B gives the shortest unweighted path. Track visited at enqueue time (not pop time) in O(V + E) time, O(V) space.\n\nQueue: [(A,0)] -> pop A push B,C dist 1 -> pop B see D dist 2 -> shortest path 2 hops. DFS might dive 100 hops down a detour before finding D.",
      "follow": "What if edges carry positive latency weights (e.g., network hops in milliseconds)?",
      "reply": "Replace queue with a min-heap (Dijkstra's algorithm) ordered by cumulative distance, skipping stale heap entries where popped_dist > dist[u], running in O((V + E) log V)."
    },
    {
      "title": "Topological Sort Course Schedule",
      "question": "Given N tasks and prerequisite pairs [u, v] (v must finish before u), return a valid execution order or detect a deadlock cycle in O(V + E).",
      "answer": "Use Kahn's algorithm (BFS topological sort): compute in-degree for every node, enqueue all 0-in-degree nodes, repeatedly pop node, append to order, and decrement neighbour in-degrees pushing newly zero nodes. Cycle exists iff len(order) < N.\n\nTasks 0->1, 0->2, 1->3, 2->3. In-deg [0,1,1,2]. Pop 0 -> deg [0,0,0,2] push 1,2 -> pop 1,2 -> push 3 -> pop 3. Order [0,1,2,3].",
      "follow": "What if you must minimize total wall-clock time when independent tasks run in parallel?",
      "reply": "Compute earliest finish time DP along topological order: finish[u] = duration[u] + max(finish[prereq]). Total parallel time = max(finish) (critical path length)."
    },
    {
      "title": "Dynamic Programming Staircase to Coin Change",
      "question": "Count ways to climb n stairs taking 1 or 2 steps in O(1) space. Contrast with minimum coins needed to make amount A using coins [1, 3, 4] (amount=6).",
      "answer": "Staircase count satisfies dp[i] = dp[i-1] + dp[i-2], storing only two rolling variables (O(n) time, O(1) space). Coin change minimises dp[a] = 1 + min(dp[a - c]) over coins c <= a in O(A * len(coins)) time.\n\nStairs n=5 -> 8 ways. Coins [1,3,4], amount=6: dp=[0,1,2,1,1,2,2] -> min 2 coins (3+3).",
      "follow": "What if greedy picks largest coin first for amount=6 with coins [1, 3, 4]?",
      "reply": "Always initialize unreachable amounts to sentinel INF (A + 1) and verify final dp[A] > A returns -1 when amount cannot be formed."
    },
    {
      "title": "Valid Parentheses Stack Check",
      "question": "Validate whether bracket string \"({[]})\" is balanced and properly nested in O(n) time and O(n) space.",
      "answer": "Push opening brackets onto a stack. On a closing bracket, fail immediately if stack is empty or top doesn't match the expected opener via hash map. Valid iff stack is empty at the end.\n\n\"({[]})\" -> push (, {, [ -> match ], }, ) -> empty stack -> True. \"([)]\" -> mismatch on ) against [ -> False.",
      "follow": "What if the string has only one bracket type \"(\" and \")\" and you want O(1) space?",
      "reply": "With a single bracket type, replace the stack with an integer balance counter: +1 on \"(\", -1 on \")\", fail immediately if balance < 0, valid iff final balance == 0."
    }
  ],
  "Data Engineer": [
    {
      "title": "Idempotent Daily Partition Backfill",
      "question": "A daily Spark/SQL ETL job inserts yesterday's orders into an analytics table. On failure, retrying inserts duplicate rows and doubles revenue. How do you guarantee strict idempotency on reruns?",
      "answer": "I would stage a complete partition from a fixed source snapshot, verify unique order IDs and reconcile totals, then publish with an atomic replacement supported by the table format. If using MERGE, deduplicate inputs and define how corrections and deletions are handled.\n\nDay Dec 26 has 100000 orders totalling Rs 4.2Cr. Retry 1 failed at row 50000 -> naive append left 150000 rows (Rs 6.3Cr). Partition overwrite drops Dec 26 slice atomically and writes clean 100000 rows (Rs 4.2Cr).",
      "follow": "What if the job must backfill 30 historical days in parallel without locking readers?",
      "reply": "Run each historical date inside its own isolated partition overwrite (zero shared lock conflicts across parallel days) on Iceberg/Delta/Parquet with atomic manifest commits so BI readers never see half-written partitions."
    },
    {
      "title": "Slowly Changing Dimension SCD Type 2",
      "question": "A customer moves from Pune to Bengaluru in July. Finance wants historical June orders attributed to Pune, while Marketing wants current city Bengaluru. Design SCD Type 2 dimension storage.",
      "answer": "Give each version its own surrogate key. Match the customer ID and require order_ts >= valid_from AND (valid_to IS NULL OR order_ts < valid_to). Use one time zone and enforce non-overlapping intervals. Marketing selects the open version.\n\nVersion 101 is Pune until 1 July at 00:00, exclusive. Version 102 starts at precisely that instant in Bengaluru with a null end. A 30 June order at 23:59 matches only 101. An order at the boundary matches only 102.",
      "follow": "What if an order arrives late (backdated June 28) AFTER the July city update ran?",
      "reply": "Join by the original event timestamp. A 28 June order arriving in August still maps to version 101. Assert exactly one matching version per order."
    },
    {
      "title": "Late Arriving Events and Watermarks",
      "question": "A Kafka-to-Spark streaming job aggregates 5-minute UPI payment totals. Mobile network delays cause 2 percent of events to arrive 12 minutes late. How do you handle late data cleanly?",
      "answer": "I would store the raw stream durably, group by event time and set a 15-minute watermark delay for this example. Inspect the observed watermark and state size. The watermark follows event-time progress. A separate repair job compares raw events with published totals.\n\nWith the greatest observed event timestamp at 10:15, the watermark may have advanced to 10:00. A 10:03 event still belongs to the open 10:00–10:05 window. Once the watermark passes 10:05 the state may be removed. Spark does not automatically send discarded records to a side table.",
      "follow": "What if an offline bank settlement file arrives 18 hours late the next morning?",
      "reply": "Run a nightly batch reconciliation job (lambda/kappa repair) merging ultra-late 18h settlement records via idempotent MERGE into affected date partitions."
    },
    {
      "title": "Small Files Problem in Data Lakes",
      "question": "A streaming job writes Parquet every 30 seconds across 100 partitions, creating 288000 tiny 15 KB files per day on S3. Analytical queries suddenly take 4 minutes instead of 4 seconds. Fix it.",
      "answer": "Thousands of tiny files drown object-store LIST/GET calls, metadata overhead, and Spark task scheduling. Target 128 MB to 512 MB Parquet files by buffering micro-batches longer AND scheduling periodic bin-packing compaction jobs (e.g., Iceberg rewrite_data_files / OPTIMIZE).\n\n288000 files * 15 KB = 4.3 GB total. Compacting into ~16 files of ~256 MB slashes S3 GET calls by 18000x, dropping Trino/Athena query latency from 240s to 3.5s.",
      "follow": "What if compaction runs right while BI dashboards are querying the table?",
      "reply": "Iceberg/Delta compaction commits atomically via snapshot isolation: dashboards keep reading old valid snapshots seamlessly until the compacted snapshot flips live, then expire orphaned tiny files safely later."
    },
    {
      "title": "Data Skew Salting Joins in Spark",
      "question": "A Spark join between orders (500M rows) and merchants (100k rows) hangs at 99 percent for 40 minutes on 1 single reducer task. Diagnose and fix.",
      "answer": "Classic key skew: one mega-merchant (or NULL merchant_id) owns 40 percent of all 500M orders, sending 200M rows to one single executor partition (causing spill/OOM). For huge-huge joins, salt the skewed key by appending random 0..N-1 to orders and exploding merchants N times (and filter/isolate NULLs separately).\n\nMerchant M1 has 200M rows. Adding salt 0..9 splits M1 into 10 balanced chunks of 20M rows each across 10 executors, cutting the 40-minute straggler down to ~4 minutes.",
      "follow": "What if the smaller table fits comfortably in executor memory (e.g., 15 MB)?",
      "reply": "If the merchant table is only 15 MB, skip shuffling AND salting completely — use a Broadcast Hash Join sending the 15 MB table to every executor in 1 second."
    },
    {
      "title": "Star Schema vs Normalized 3NF",
      "question": "Compare a normalized 3NF OLTP schema against a dimensional Star Schema (Fact + Dimension tables) for a BI warehouse serving 500 daily analysts.",
      "answer": "3NF optimizes fast, anomaly-free single-row OLTP writes via many small tables. A Star Schema optimizes fast, intuitive BI reads using large numeric Fact tables (at clear declared grain) surrounded by denormalized Dimension tables — minimizing joins and preventing analyst errors.\n\nBI query \"revenue by state and category\" joins 1 central fact_order_items table to 2 dims (dim_customer, dim_product) instead of 9 normalized OLTP tables — 5x simpler SQL and faster columnar scans.",
      "follow": "What if an analyst needs order-line level metrics (item quantity) AND order-level metrics (shipping fee) in the same dashboard?",
      "reply": "Declare grain strictly (\"1 row = 1 order line item\") and either split shipping into a separate order-level fact table OR allocate shipping proportionally across lines while documenting both columns clearly."
    },
    {
      "title": "Partitioning vs Clustering Bucketing",
      "question": "A 20 TB BigQuery/Iceberg events table gets queried daily by WHERE event_date >= ... AND tenant_id = ? Pick exact partition and clustering keys to cut scan cost 90 percent.",
      "answer": "Partition by low-cardinality coarse time column (event_date -> ~365-1000 partitions). Cluster/sort inside each partition by high-cardinality filter columns (tenant_id, event_type). Queries prune whole dates first, then skip non-matching micro-blocks via min/max stats.\n\n20 TB / 365 days ~ 55 GB/day. 7-day query scans 385 GB without clustering; clustering by tenant_id skips 95 percent of row groups inside those 7 days -> scans only ~19 GB (95 percent cheaper).",
      "follow": "What if you partition by tenant_id when you have 50000 tiny SME tenants?",
      "reply": "Keep partitioning strictly coarse (event_date or event_month) and place tenant_id as the leading cluster/Z-order sort key so both 1-row SMEs and giant enterprises scan minimal bytes."
    },
    {
      "title": "Schema Evolution Breaking Pipelines",
      "question": "An upstream mobile app team renames field amt to amount_paise and changes user_id from string to int without warning, crashing the nightly warehouse pipeline. Prevent this structurally.",
      "answer": "Establish data contracts using versioned schemas (Avro/Protobuf/JSON Schema) inside a Schema Registry enforcing backward/forward compatibility in CI. Reject breaking renames or type changes automatically before merge — route incompatible payloads to a quarantine DLQ.\n\nAdding optional nullable field coupon_code (with default NULL) passes backward compatibility automatically -> old consumers ignore it seamlessly, new consumers read it cleanly.",
      "follow": "What if upstream MUST add a brand-new optional coupon_code field next sprint?",
      "reply": "Allow additive nullable fields smoothly via schema evolution (mergeSchema carefully guarded), while forcing major version bump (orders.v2) + dual-write migration window for breaking renames or type shifts."
    },
    {
      "title": "Change Data Capture CDC vs Polling",
      "question": "Compare log-based CDC (Debezium reading Postgres WAL) against periodic SELECT ... WHERE updated_at > ? polling for syncing a busy OLTP database to a data lake.",
      "answer": "Polling misses hard deletes, can miss rapid mid-poll updates, and puts repeated heavy query load on the primary OLTP DB. Log-based CDC reads the database's existing write-ahead log (WAL) continuously in near real time with tiny overhead, capturing inserts, updates, AND deletes in strict commit order.\n\nCDC emits {op:'d', before:{id:9}, ts_ms:...} straight to Kafka -> lakehouse MERGE marks/deletes id=9 accurately so analytics matches OLTP continuously.",
      "follow": "What if a row gets hard-deleted (DELETE FROM orders WHERE id = 9) in Postgres?",
      "reply": "With polling, hard deletes vanish invisibly unless soft-deleted (is_deleted=true). CDC captures op='d' natively from WAL — just remember to monitor WAL replication-slot disk usage if CDC consumer lags."
    }
  ],
  "DevOps Engineer": [
    {
      "title": "Kubernetes CrashLoopBackOff Triage",
      "question": "A production API pod enters CrashLoopBackOff right after a Helm release. Outline your exact first 4 kubectl diagnostics in order.",
      "answer": "Run kubectl describe pod <name> (checks events, OOMKilled exit 137, image pull, mount errors), then kubectl logs <name> --previous (captures stack trace from the crashed container before restart), inspect exit code, and check Deployment diff/ConfigMap/Secret keys.\n\nDescribe shows Last State: Terminated, Reason: OOMKilled, Exit Code: 137 -> app exceeded memory limit (512Mi) on boot while loading caches. Raising limit after profiling fixes crash immediately.",
      "follow": "What if kubectl logs --previous returns completely empty output?",
      "reply": "Empty --previous logs plus Exit Code 137 usually mean instant kernel OOMKill before stdout flushed — or a missing entrypoint binary/probe killing startup; inspect kubectl get events and exec with a sleep override if needed."
    },
    {
      "title": "Zero-Downtime Rolling Deploy Strategy",
      "question": "Rolling out a new version of a 10-pod API drops ~2 percent of requests with 502 Bad Gateway every deploy. Fix Deployment probes, strategy, and shutdown hooks.",
      "answer": "Configure maxUnavailable: 0, maxSurge: 2 so old pods stay live until new pods pass /readyz. Add preStop sleep (5s) so Service endpoints remove the pod before SIGTERM closes sockets, and drain in-flight HTTP requests cleanly within terminationGracePeriodSeconds (30s).\n\nTimeline: new pod passes /readyz -> kube removes old pod from Endpoints -> old pod sleeps 5s serving trailing packets -> drains active calls -> exits 0 cleanly. Zero 502s.",
      "follow": "What if a bad deploy passes /healthz TCP check while failing 50 percent of real SQL queries?",
      "reply": "A shallow TCP /healthz cannot catch broken SQL migrations. Make /readyz check lightweight app DB readiness AND wire automated canary rollback (Argo Rollouts/Flagger) triggering on 5xx > 1 percent."
    },
    {
      "title": "Docker Image Size and Layer Caching",
      "question": "A Python/Node Dockerfile builds a 1.8 GB image taking 9 minutes in CI because every tiny code edit invalidates pip/npm install layers. Cut size and build time drastically.",
      "answer": "Use multi-stage builds with a slim/distroless runtime base, copy ONLY dependency manifests (requirements.txt / package-lock.json) BEFORE copying app source code so Docker caches the heavy install layer across code edits, add a strict .dockerignore, and run as non-root UID.\n\nExample build measurements are 1.8 GB and 540 seconds before, then 180 MB and 25 seconds after. With decimal units that is a tenfold size reduction and a 21.6-fold speedup. Compare cold and warm builds separately.",
      "follow": "What if a developer copies .env or ~/.ssh/id_rsa inside the image during debugging?",
      "reply": "Deleting .env in a later RUN rm layer does NOT remove it from Docker image history — anyone can extract the previous layer. Rotate leaked secrets immediately and block sensitive patterns in .dockerignore."
    },
    {
      "title": "CPU Throttling vs Memory OOM Limits",
      "question": "A latency-sensitive Go/Node pod runs at only 30 percent average CPU yet suffers random 400 ms p99 latency spikes. Kubernetes metrics show heavy CFS CPU throttling. Why?",
      "answer": "Kubernetes translates CPU limits into Linux CFS quotas (e.g., 500m = 50 ms allowed per 100 ms period). Multi-threaded spikes burn all 50 ms in 12 ms, then the kernel FREEZES the pod for the next 88 ms causing severe p99 tail spikes.\n\nSetting requests=500m with higher bursty limits (or omitting hard CPU limits on latency-critical workloads while keeping requests accurate for scheduling) eliminated CFS throttling spikes — p99 fell 420 ms -> 35 ms.",
      "follow": "What if you remove memory limits too alongside CPU limits?",
      "reply": "Without a memory limit a leaking container can contribute to node-wide pressure and evictions. Measure the working set, leave headroom and set an appropriate limit. Check CPU and memory settings together when evaluating the pod’s QoS class."
    },
    {
      "title": "Terraform State Drift and Locking",
      "question": "Two DevOps engineers run terraform apply simultaneously against production VPC infrastructure, corrupting state and trying to recreate a live RDS database. Prevent both.",
      "answer": "Use a shared backend that supports locking. For a compatible Terraform S3 backend, enable use_lockfile, limit state access and enable versioning. Serialise applies for each state in CI. Review replacement plans and safeguard critical resources separately.\n\nRun A takes the state lock. Run B waits up to its configured lock timeout or fails. After A finishes, refresh and replan B against the new state. Version history helps recover state files but does not undo infrastructure changes.",
      "follow": "What if someone manually edits a security-group rule in the AWS Console during a 2 AM outage?",
      "reply": "Run a scheduled read-only drift-detection terraform plan job daily in CI alerting Slack on any console drift; either codify the hotfix rule back into Terraform PR or revert it cleanly."
    },
    {
      "title": "GitOps ArgoCD Reconciliation Loop",
      "question": "Compare push-based CI deploys (Jenkins/GitHub Actions running kubectl apply directly) versus pull-based GitOps (ArgoCD syncing cluster state continuously from a Git repo).",
      "answer": "A push pipeline applies a release using a scoped deployment identity. A GitOps controller pulls desired state and compares it with live state. Both need limited permissions. Argo CD can report drift without correcting it when automatic sync or self-healing is disabled.\n\nSomeone scales a deployment from 10 to 50. If replicas are managed in Git and automated self-healing is enabled, the controller may restore 10. If an autoscaler owns replicas, avoid making Git compete with it.",
      "follow": "What if a bad deploy breaks production while ArgoCD auto-sync is enabled?",
      "reply": "To roll back safely under auto-sync, run git revert on the bad commit (or temporarily disable auto-sync on the app during an incident) so Git remains the single authoritative truth."
    },
    {
      "title": "CI/CD Pipeline Secrets Management",
      "question": "A GitHub Actions pipeline passes AWS_SECRET_ACCESS_KEY long-lived IAM credentials to build and deploy containers. Upgrade it to least privilege and zero static keys.",
      "answer": "Replace static long-lived cloud keys with OIDC Federation (short-lived 15-minute STS tokens scoped tightly to one repo/branch). Separate untrusted PR build jobs (zero prod deploy secrets) from protected main-branch deploy jobs requiring environment approval.\n\nPR from fork runs unit tests only (no prod credentials injected). Merge to main exchanges signed GitHub OIDC token for 15-min AWS role scoped strictly to pushing one ECR repo.",
      "follow": "What if a malicious third-party npm postinstall script runs inside the CI build job?",
      "reply": "Pin third-party GitHub Actions to immutable commit SHAs (never mutable @v3 tags), run isolated build environments with minimal egress, and disable secrets on untrusted fork PRs."
    },
    {
      "title": "Prometheus Alerting Burn Rate SLOs",
      "question": "Your team gets woken up 12 times a week by noisy CPU > 80 percent alerts while real checkout outages go unnoticed. Replace resource alerts with SLO Error Budget Burn-Rate alerts.",
      "answer": "I would define success from the customer’s perspective. Page when the service is consuming its error budget fast enough to require action. Use CPU saturation as diagnostic evidence. Define the denominator before calculating a budget.\n\nFor a request-based target of 99.9%, the error allowance is 0.1%. A 1.44% error rate burns at 14.4 times that allowance. At steady traffic that exhausts a fresh 30-day budget in 50 hours. Check both one-hour and five-minute windows.",
      "follow": "What is the exact error budget for a 99.9 percent monthly availability SLO over 30 days?",
      "reply": "For time-based availability, 30 × 24 × 60 × 0.001 = 43.2 minutes. A request-based budget instead permits 1,000 failed requests per million eligible requests. These are different measures."
    },
    {
      "title": "DNS Outage Troubleshooting Linux Tools",
      "question": "A container suddenly fails calling https://api.stripe.com with Could not resolve host, yet pings to 8.8.8.8 succeed. Walk through systematic DNS debugging inside Kubernetes.",
      "answer": "Check /etc/resolv.conf inside the pod (nameserver IP, ndots:5 search domains), test dig @<coredns-ip> api.stripe.com directly, inspect CoreDNS pod logs/CPU/restarts, and verify NetworkPolicy isn't blocking UDP/TCP port 53.\n\nClassic K8s ndots:5 trap: resolving \"api.stripe.com\" (only 2 dots < 5) tries 4 bogus internal cluster suffixes first (api.stripe.com.default.svc.cluster.local...) — multiplying DNS traffic 5x.",
      "follow": "What if DNS lookups succeed only sometimes with intermittent 5-second timeouts?",
      "reply": "Intermittent exact 5-second timeouts are the classic Linux glibc conntrack UDP race condition. Enable NodeLocal DNSCache, add options single-request-reopen, or use TCP DNS fallback."
    }
  ],
  "QA Automation Engineer": [
    {
      "title": "Eliminating Flaky Sleep Calls in E2E",
      "question": "A Playwright checkout test waits five seconds after clicking Pay. Six runs spend 30 seconds waiting, yet 15% of CI runs still fail. How would you replace the fixed delay?",
      "answer": "Hardcoded sleeps guess network timing — too short flakes under CI load, too long slows suites miserably. Replace every fixed sleep with auto-waiting web-first assertions tied to observable UI state or exact network responses (expect(locator).toBeVisible(), page.waitForResponse).\n\nStart the response listener before clicking Pay. Match the method, order endpoint and test order ID. Check the response and use a retrying assertion on the visible receipt for that ID. Simulate a 5.1-second response within a ten-second test budget.",
      "follow": "What if the payment confirmation spinner appears quickly then disappears only after an async API call finishes?",
      "reply": "Assert spinner hides (toBeHidden) before asserting confirmation text visible, plus verify the underlying API payload returned status=\"confirmed\" so UI never passes on cached text."
    },
    {
      "title": "Test Pyramid Balance and ROI",
      "question": "A team has 400 slow Selenium/Playwright E2E tests, 15 API integration tests, and 10 unit tests. Every PR takes 45 minutes and devs ignore broken tests. Redesign the test suite.",
      "answer": "Move pure validation to fast unit tests. Check persistence and error handling through API integration tests. Keep browser journeys for behaviour that depends on the UI or crosses system boundaries. Choose the split by risk and measured runtime.\n\nIf 320 of the 400 browser checks cover only input rules, map those rules to lower-level tests and keep 80 browser journeys. Compare wall time, failure diagnosis time and escaped defects before and after the move.",
      "follow": "What if leadership says unit tests don't prove the real checkout button works?",
      "reply": "Keep 15-25 rock-solid browser E2E smoke tests exclusively for high-revenue user journeys, verifying wiring across real browser, CSS, CORS, and payment button clickability."
    },
    {
      "title": "Resilient Locators vs Brittle XPath",
      "question": "Tests fail every time CSS styles or wrapper divs change because selectors look like //div[3]/div[2]/span[1]. Design durable locator strategy following user semantics.",
      "answer": "Stop targeting DOM structure or generated Tailwind classes. Follow Playwright/Testing Library priority: (1) getByRole with accessible name, (2) getByLabel / placeholder for inputs, (3) getByText for stable copy, and (4) explicit data-testid when semantics alone are ambiguous.\n\nLocate the Pay now button by role and accessible name. Change the wrapper element and confirm the test still works. Rename the button and confirm the locator catches the change. Also test the actual payment result.",
      "follow": "What if two identical \"Delete\" buttons sit inside different rows of an invoice table?",
      "reply": "Scope inside the specific semantic row container: page.getByRole('row', {name: /INV-1042/}).getByRole('button', {name: 'Delete'}) — zero brittle row index [2]."
    },
    {
      "title": "Boundary Value Analysis and Equivalence",
      "question": "A bank transfer input accepts amounts from Rs 100 to Rs 100000 inclusive (max 2 decimals). Design the minimal high-signal test dataset using Equivalence Partitioning + Boundary Value Analysis.",
      "answer": "Testing random middle numbers (500, 1200, 4500) wastes effort. Test one representative per class plus exact edges (min-1, min, min+1, max-1, max, max+1): 99.99 (reject), 100.00 (pass), 100.01 (pass), 99999.99 (pass), 100000.00 (pass), 100000.01 (reject), plus 0, -50, 100.123 (3 decimals), empty, non-numeric.\n\nFor the lower edge, reject 99.99 and accept 100.00 and 100.01. At the upper edge, accept 99999.99 and 100000.00, then reject 100000.01. Check malformed and over-precision inputs separately.",
      "follow": "What if a floating-point UI converts Rs 19.99 * 100 into 1998.9999999999998 paise?",
      "reply": "Test conversion separately. Parsing the decimal string 19.99 gives 1,999 paise. The transfer rule must still reject this amount because it is below INR 100."
    },
    {
      "title": "Test Data Isolation and Parallel Safety",
      "question": "Running 20 API/E2E tests in parallel against one shared staging account (test@example.com) causes random failures when Test A deletes an order Test B is editing. Fix test isolation.",
      "answer": "Every test must own isolated, deterministic, unique test data and never depend on execution order or another test's leftover rows. Seed uniquely scoped records (org_${uuid}, user_${workerId}_${runId}) straight via a fast API/DB fixture factory (never UI clicking) and clean up safely.\n\nWorker 1 edits order_w1_abc, Worker 2 deletes order_w2_def — 100 percent parallelizable across 8 CI shards with zero cross-test interference.",
      "follow": "What if creating a brand-new user via UI signup for every single test slows the suite by 5 seconds per test?",
      "reply": "Reuse an authenticated session cookie/storageState fixture per worker (logs in once via API in 80 ms, not 5s UI) while generating fresh unique entities per test."
    },
    {
      "title": "Flaky Test Quarantine and Root Cause",
      "question": "Your CI suite has 12 flaky tests causing developers to hit \"Re-run failed\" blindly until green — masking real production bugs. Build an engineering policy to crush flakiness.",
      "answer": "Stop normalizing blind retries. Measure per-test flake rate weekly. When a test fails intermittently without code change, immediately quarantine it out of the blocking PR gate into a nightly diagnostic run while auto-opening a priority ticket with owner + trace artifact. Fix top 5 root causes (timing, shared data, clock/timezone, animation, external API).\n\nFlake taxonomy: 50 percent async waits/animations, 30 percent shared test data, 15 percent unmocked third-party APIs, 5 percent real subtle app race bugs.",
      "follow": "What if a critical checkout smoke test itself becomes flaky?",
      "reply": "Never leave a critical checkout test unmonitored in quarantine — attach a 48-hour SLA to diagnose, replace with a targeted deterministic API/UI assertion if needed, and keep max 1 diagnostic retry strictly logging flakes to telemetry."
    },
    {
      "title": "API Contract Testing vs Mocking",
      "question": "Backend renames JSON key userName to fullName. Frontend unit tests (using handwritten mocks) stay green, yet production crashes. How do contract tests prevent this?",
      "answer": "Handwritten mocks drift silently from reality. Use contract testing (OpenAPI schema validation on both provider & consumer, or consumer-driven Pact contracts) so CI verifies automatically that every field/type the consumer expects actually exists in the provider's real response.\n\nConsumer defines contract expecting userName: string. Provider CI replays contract against real handler -> fails immediately pointing to the exact renamed key BEFORE merge.",
      "follow": "What if you have 12 microservices exchanging REST JSON plus Kafka events?",
      "reply": "Validate Kafka/event schemas identically using a Schema Registry (Avro/Protobuf/JSON Schema) enforcing backward compatibility on every producer PR."
    },
    {
      "title": "Mocking External Third-Party Gateways",
      "question": "Payment tests calling live Razorpay/Stripe sandboxes fail randomly whenever vendor sandbox drops or rate-limits. How do you test payment flows reliably in CI?",
      "answer": "Use deterministic local fakes / WireMock / MSW for 95 percent of CI tests — injecting exact success, decline, 504 timeout, and duplicate webhook fixtures in milliseconds. Keep 1 tiny scheduled nightly contract check against the real vendor sandbox verifying auth/signature format hasn't drifted.\n\nFake gateway simulates: (a) instant capture, (b) slow 10s timeout -> triggers idempotent retry, (c) double webhook -> asserts single order fulfilled. Runs in 120 ms with zero internet dependency.",
      "follow": "What if you mock the gateway completely and miss a subtle webhook signature bug in production?",
      "reply": "Generate realistic HMAC-SHA256 signed webhook payloads locally using the exact same verification helper in CI, plus test live sandbox nightly so both speed and realism stay covered."
    },
    {
      "title": "CI Test Failure Debug Artifacts",
      "question": "A Playwright test fails ONLY in headless Linux CI at step 14 — passing effortlessly on your MacBook. What exact artifacts must CI save so you debug in 2 minutes instead of guessing?",
      "answer": "Configure Playwright to record rich on-failure-only artifacts: full Trace Viewer zip (DOM snapshots per action, network HAR, console logs, timestamps), screenshot at failure, short video, and backend correlation X-Request-Id. Zero storage bloat on passing tests.\n\nOpening trace.zip shows exact step 14: POST /api/cart returned 403 CORS blocked in CI Linux container because APP_URL env lacked http://. Fixed in 90 seconds.",
      "follow": "What if screenshots alone don't explain why a button stayed disabled?",
      "reply": "Trace Viewer exposes every network response body, React console warning, and disabled button attribute right at the exact millisecond of failure — far clearer than a static screenshot."
    }
  ]
};
