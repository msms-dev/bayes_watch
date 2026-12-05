import type { Rewrite } from './types.ts';

/** Layer 12: data engineering and production, rewritten in the app's voice (docs/voice.md). */
export const r12: Record<string, Rewrite> = {
  sql: {
    hook: 'Matching two guest lists, and a running total down a column',
    oneLiner: 'The everyday language for getting data.',
    plain: [
      "SQL is how most data gets pulled and shaped. Joins match rows across tables, like matching two guest lists by name. GROUP BY sums things up per group, such as total views per title. Window functions work across related rows while keeping every row, for running totals, rankings and \"last week's value\".",
      'Most analysis starts in SQL. So do many modelling mistakes, such as duplicated rows and leaked information.',
    ],
    useWhen: ['You are pulling, cleaning and summarising data before modelling.'],
    watchOut: [
      '**A join can quietly duplicate rows.** One user matched to three sessions becomes three rows, and sums get inflated.',
      "**NULL doesn't equal anything,** not even another NULL.",
    ],
    notWhen: ['You need heavy statistics or modelling. Move to Python once the data is shaped.'],
    inWork: 'Building training tables, with features calculated as of each prediction date.',
    prove: [
      {
        heading: 'Why joins multiply rows',
        body: [
          'A user has 1 row in the users table and 3 rows in the sessions table. Joining them gives 3 rows for that user, each carrying their monthly price.',
          'Sum the price afterwards and that user is counted 3 times. The fix is to sum each table to one row per user before joining.',
        ],
      },
      {
        heading: 'The NULL trap',
        body: ['Any comparison with NULL gives "unknown", not true or false. A filter keeps only rows where the condition is true. So "price is not 5" quietly drops every row where price is NULL. Check for NULLs explicitly.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'After joining users to their viewing sessions, total revenue triples. Why?',
        options: ['Revenue really rose', 'Each user row was repeated once per session', 'A rounding error', 'A currency conversion'],
        answer: 1,
        why: 'A one-to-many join repeats the "one" side. Sum it up first, or join more carefully.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does a window function do differently from GROUP BY?',
      model: 'It calculates across related rows but keeps every row, instead of squashing them into one per group.',
      check: 'It keeps every row.',
    },
    detail: {
      mechanics: 'Joins combine tables using matching keys. GROUP BY squashes rows into summaries. Window functions calculate across related rows, such as running totals, rankings or the previous value, without squashing them.',
      purpose: 'It is the everyday language for getting and shaping data.',
      steps: ['Decide what one row of the result should be, such as one row per user per day.', 'Join carefully, watching for duplicates.', 'Summarise, or use window functions.', 'Check the row count after each step.'],
      choices: ['An INNER join keeps only matches. A LEFT join keeps everything from the first table. Window functions include ROW_NUMBER, LAG and running SUM.'],
      tradeoffs: ['Joining on keys that aren\'t unique quietly multiplies rows.'],
      practice: ['Break long queries into named steps with `WITH`. Check `COUNT(*)` before and after each join.'],
    },
  },

  'data-modelling': {
    hook: 'A library catalogue: one record per book, many loans',
    oneLiner: 'Organise tables so every number means one thing.',
    plain: [
      "A library has one record per book and many loan records. Analytics tables work the same way. Fact tables record events, such as views or payments. Dimension tables describe things, such as titles, users and dates. The facts sit in the middle and link out to the descriptions.",
      'Every table should have a clear grain, meaning exactly what one row represents, such as "one row per user per day". Clear grain and keys stop double counting, and make tables reusable.',
    ],
    useWhen: ['You are designing analytics tables that other people will reuse.'],
    watchOut: ['**Unclear grain is behind most wrong totals.**'],
    notWhen: ["It's a one-off exploration. Don't over-design."],
    inWork: 'Viewing-event fact tables, joined to title and user dimension tables.',
    prove: [
      {
        heading: 'How grain causes double counting',
        body: [
          "Say a table has one row per user per active day, and each row repeats the user's monthly plan price.",
          "Sum the price column, and a user active on 20 days is counted 20 times. Keep each fact at its natural grain, and look descriptions up from the dimension tables instead.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'What does a table\'s "grain" mean?',
        options: ['Its file size', 'Exactly what one row represents', 'How often it updates', 'How old it is'],
        answer: 1,
        why: 'For example, "one row per title per country per day".',
      },
    ],
    explain: {
      prompt: "In one sentence: why state a table's grain?",
      model: 'So everyone knows what a row represents, and avoids double counting when joining or summing.',
      check: 'One row means one thing.',
    },
    detail: {
      mechanics: "Fact tables record events, such as streams or payments, at a clear grain. Dimension tables describe things, such as titles and users. Keys link them, so every number has one meaning and joins don't duplicate.",
      purpose: 'It organises data so analysis is reliable and fast.',
      steps: ["Define each fact table's grain.", 'Create dimension tables, each with a unique key.', 'Link the facts to the dimensions.', 'Write down the definitions.'],
      choices: ['A star layout is simple and fast. Splitting dimensions further saves space. One wide table is easiest for analysts.'],
      tradeoffs: ['Splitting tables up saves space. Combining them makes queries faster.'],
      practice: ["Keep the history of things that change, such as a user's plan over time. dbt is the standard tool for building these tables."],
    },
  },

  pipelines: {
    hook: 'A factory conveyor with stations',
    oneLiner: 'Data that flows reliably from source to model, on schedule.',
    plain: [
      "A data pipeline works like a factory conveyor. Each station does one job: pull data from a source, clean it, combine it, and deliver it where it's needed. ETL cleans the data before storing it. ELT stores the raw data first and cleans it inside the warehouse, which is the modern default.",
      'Tools called orchestrators, such as Airflow or Dagster, run each step on schedule, in the right order, and retry when something fails.',
    ],
    useWhen: ['Anything has to run repeatedly, such as daily features or weekly forecasts.'],
    watchOut: [
      '**A step can "succeed" while producing empty data.** Test the outputs.',
      '**Hidden dependencies between jobs.**',
    ],
    notWhen: ['It is a genuinely one-off analysis.'],
    inWork: 'Nightly feature tables that feed a churn model.',
    prove: [
      {
        heading: 'Why long pipelines fail more',
        body: [
          'If each step works 99% of the time, a pipeline of 10 steps works 0.99¹⁰ ≈ 90% of the time.',
          'That is about three failed nights a month. As pipelines grow, automatic retries for brief glitches, and alerts for real failures, matter more and more.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'A daily feature job ran "successfully" but produced zero rows. What would have caught it?',
        options: ['Nothing could', 'A data quality test on the row count', 'A faster server', 'More features'],
        answer: 1,
        why: 'Pipelines should test what they produce, not just whether they finished.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does an orchestrator do?',
      model: 'It runs pipeline steps on schedule and in the right order, and retries or alerts when something fails.',
      check: 'Schedule, order, retries.',
    },
    detail: {
      mechanics: 'ETL cleans data before loading it into the warehouse. ELT loads the raw data first, and cleans it inside the warehouse. Orchestrators schedule each step, and handle the order and retries.',
      purpose: 'It moves data reliably from its source to analysis and models.',
      steps: ['Pull from the sources.', 'Load the raw data.', 'Clean and combine it in tested steps.', 'Schedule and monitor it.'],
      choices: ['ELT is the modern default with cloud warehouses. Common orchestrators are Airflow, Dagster and Prefect.'],
      tradeoffs: ['More steps make each one clearer, but give more places to fail.'],
      practice: ['Make each step safe to re-run without causing duplicates. Alert on late or failed runs.'],
    },
  },

  'data-quality': {
    hook: 'Checking the ingredients before cooking',
    oneLiner: 'Check the ingredients before you cook.',
    plain: [
      "Data quality tests check that what should be true really is. No duplicate keys. No blanks where a value is required. Values within sensible ranges. Row counts within expected bounds. Data that is up to date.",
      'Data contracts agree these rules with the teams who produce the data. Then a change that would break things gets caught before it reaches a model.',
    ],
    useWhen: ['Any data used in production, for decisions or models.'],
    watchOut: ['**Checking only column types misses values that are the right type but wrong.**'],
    notWhen: [],
    inWork: 'dbt tests and Great Expectations checks on viewing tables.',
    formulaExplain: {
      x: 'The extra rows: rows beyond one per key.',
      n: 'All the rows in the table.',
      div: 'Dividing gives the share.',
      d: 'The duplicate rate. It should be exactly 0 for a table with one row per key.',
    },
    tryIt: {
      setup: [
        { label: 'ROWS', value: '10,000', role: 'gradient' },
        { label: 'DISTINCT', value: '9,800', role: 'hyper' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['A table should have one row per user. It has 10,000 rows but only 9,800 different users.', 'Extra rows: 10,000 − 9,800 = 200.', 'Duplicate rate: 200 ÷ 10,000 = 0.02, or 2%.'],
        result: '2% duplicates',
      },
      yourTurn: {
        prompt: 'A viewing table should have one row per user per day. Today it has 2,000,000 rows and 1,900,000 different user-days.',
        fields: [{ label: 'duplicate rate =', answer: 0.05, role: 'param' }],
        hints: ['Extra rows: 100,000. Divide by 2,000,000.'],
        solution: '100,000 ÷ 2,000,000 = 5%. Any total from this table is inflated by about 5%.',
        success: 'One test on the key would have caught it before the dashboard did.',
      },
    },
    prove: [
      {
        heading: 'Spotting a volume jump',
        body: [
          'If a table usually gets about 100,000 rows a day, normal day-to-day wobble is only about ±300.',
          'So a jump of 5,000 rows is far too big to be chance. It is almost certainly a bug, such as events being logged twice.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Which test would catch a tracking bug that doubled events overnight?',
        options: ['A column type check', 'A check on row counts or volume', 'A spell check', 'None of these'],
        answer: 1,
        why: 'A sudden jump in volume is the tell-tale sign of duplicated events.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is a data contract?',
      model: "An agreement with the team producing the data about its structure and quality, so changes don't silently break things downstream.",
      check: 'Agreed expectations.',
    },
    detail: {
      mechanics: 'Test data like code: check for duplicates, blanks, sensible ranges and freshness on every run. The duplicate rate is the extra rows divided by all rows. That\'s the formula below. Data contracts agree the rules with the teams producing the data.',
      purpose: 'It catches broken data before it reaches dashboards and models.',
      steps: ['Write tests for keys, blanks, ranges and freshness.', 'Run them as part of the pipeline.', 'Block or alert when a test fails.', 'Agree contracts with the teams producing the data.'],
      choices: ['dbt tests, Great Expectations and Soda are common tools.'],
      tradeoffs: ['Too many tests create noisy alerts. Too few let errors through.'],
      practice: ['Test the most-used tables first. Stale data counts as a quality failure too.'],
    },
  },

  warehouses: {
    hook: 'A tidy warehouse, or a lake you can pour anything into',
    oneLiner: 'Where data lives, and why it matters.',
    plain: [
      'A warehouse stores tidy, structured tables, built for fast SQL analysis. A lake stores anything at all, such as raw files, logs and images, cheaply. A lakehouse adds warehouse-style tables on top of cheap lake storage.',
      'Where data lives affects how much it costs, how fast queries run, and how easy it is to trust.',
    ],
    useWhen: ['You are deciding where new data should land, and where to build tables from it.'],
    watchOut: ['**A lake with no organisation becomes a swamp** that nobody can use.'],
    notWhen: ['Your data is small. A single database is fine.'],
    inWork: 'Snowflake, BigQuery and Databricks are common homes for analytics data.',
    prove: [
      {
        heading: 'Why warehouses are fast at sums',
        body: [
          'Warehouses store each column separately. A query that sums one column out of 100 only reads that one column, about 1% of the data.',
          'Values in a column also tend to be similar, so they squash down well, often 5 to 10 times. So even less has to be read.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: "You have raw clickstream logs you might need later, but haven't cleaned yet. Where should they land first?",
        options: ['A spreadsheet', 'The lake, or the raw layer of a lakehouse', 'Your laptop', 'Nowhere'],
        answer: 1,
        why: 'Cheap, flexible storage suits raw data. Build tidy tables from it when needed.',
      },
    ],
    explain: {
      prompt: 'In one sentence: how does a lake differ from a warehouse?',
      model: 'A lake stores raw data of any kind cheaply, while a warehouse stores tidy, structured tables ready for analysis.',
      check: 'Raw anything, versus tidy tables.',
    },
    detail: {
      mechanics: 'Warehouses store tidy, structured data for fast SQL. Lakes store raw files of any type cheaply. Lakehouses add warehouse features, such as tables, on top of lake storage.',
      purpose: 'It decides where data lives, and how it is accessed.',
      choices: ['Warehouses: BigQuery, Snowflake, Redshift.', 'Lakes: files in cloud storage.', 'Lakehouses: Databricks, or table formats like Iceberg and Delta.'],
      tradeoffs: ['Warehouses are easy and fast but cost more per query. Lakes are cheap but need more engineering.'],
      practice: ['Split large tables by date to cut costs, and avoid `SELECT *` on huge tables.'],
    },
  },

  spark: {
    hook: 'Splitting a huge job across many workers',
    oneLiner: 'Split a huge job across many machines.',
    plain: [
      "When data is too big for one machine, Spark splits it into pieces called partitions. Many machines each process some pieces at the same time, then the results are combined.",
      "It looks like pandas or SQL. But some operations, such as joins and group-bys, have to move data between machines. That step, called a shuffle, is slow and expensive.",
    ],
    useWhen: ["Your data is too big for one machine's memory."],
    watchOut: [
      '**Shuffles take up most of the run time.**',
      '**One oversized partition makes everyone wait.** This is called skew.',
    ],
    notWhen: ['The data fits on one machine. pandas or a warehouse is simpler and often faster.'],
    inWork: 'Building features from billions of viewing events.',
    formulaExplain: {
      d: 'How much data you are processing.',
      t: 'The size you want each piece to be, often 100 to 200 MB, so each task is neither tiny nor huge.',
      div: 'Dividing gives how many pieces to split the data into.',
      p: 'The number of partitions. Too few and machines sit idle. Too many and the overhead adds up.',
    },
    tryIt: {
      setup: [
        { label: 'DATA', value: '10 GB', role: 'hyper' },
        { label: 'TARGET', value: '200 MB', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['10 GB is 10,000 MB (taking 1 GB as 1,000 MB).', 'With 200 MB pieces: 10,000 ÷ 200 = 50 partitions.', 'For 40 GB: 40,000 ÷ 200 = 200 partitions.'],
        result: '50 for 10 GB, 200 for 40 GB',
      },
      yourTurn: {
        prompt: 'Use 200 MB pieces. 1 TB is 1,000 GB.',
        fields: [
          { label: 'partitions for 100 GB =', answer: 500, role: 'param' },
          { label: 'for 1 TB =', answer: 5000, role: 'param' },
        ],
        hints: ['100,000 MB ÷ 200.', '1,000,000 MB ÷ 200.'],
        solution: '500 partitions, and 5,000.',
        success: 'Skew still matters: one giant key can make one partition far bigger than the rest.',
      },
    },
    prove: [
      {
        heading: 'Why shuffles are slow',
        body: [
          'To join or group by user, every row for the same user has to end up on the same machine. So rows travel across the network, and get written to disk along the way.',
          'Moving data is usually far slower than calculating with it.',
        ],
      },
      {
        heading: 'Why skew hurts',
        body: ['Work is split by key. If one key, such as a single huge account, holds 30% of the rows, one machine gets 30% of the work while the others finish early and wait. The fix is to split that key into several smaller pieces.'],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'A Spark job is slow because one partition holds 90% of the data. What is this?',
        options: ['Normal behaviour', 'Data skew', 'A memory leak', 'A network outage'],
        answer: 1,
        why: 'Lopsided keys put most of the work on one machine.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why are joins expensive in Spark?',
      model: 'They have to move data between machines, so that matching keys end up together.',
      check: 'Data moves between machines.',
    },
    detail: {
      mechanics: "Spark splits data into partitions and processes them at the same time across many machines. Aim for sensibly sized pieces: the number of partitions is roughly the data size divided by the size you want each piece to be. That\'s the formula below.",
      purpose: "It processes data too big for one machine.",
      steps: ['Read the data in.', 'Describe the transformations. Spark waits before running them.', 'Ask for a result, which triggers the work.', 'Watch for shuffles.'],
      choices: ['Spark for very big jobs. DuckDB or Polars on a single machine, which cope with surprisingly large data. Or SQL in a warehouse.'],
      tradeoffs: ['It scales a long way, but has overhead. Small data is faster on one machine.'],
      practice: ['Try DuckDB or Polars before reaching for Spark. When joining with a small table, send a copy of it to every machine.'],
    },
  },

  reproducibility: {
    hook: 'A lab notebook',
    oneLiner: 'Results you, or anyone, can recreate exactly.',
    plain: [
      "To recreate a result months later, you need to know exactly how it was made. Save every version of the code with Git. Fix the versions of every package. Record which data was used and the random seeds. And log each experiment's settings and results.",
      'Like a lab notebook, this lets you answer "which model is live, and how was it trained?" long after the fact.',
    ],
    useWhen: ['Any model might be revisited, audited or retrained.'],
    watchOut: ['**Package versions that aren\'t fixed change results without warning.**'],
    notWhen: ["It's throwaway exploration. Even then, save the notebook."],
    inWork: 'Tracking experiments with MLflow or Weights & Biases.',
    prove: [
      {
        heading: 'Why results drift',
        body: [
          'Random seeds decide things like the train/test split and starting weights. Change the seed and the result changes.',
          'Computers also add decimals with tiny rounding errors, so adding the same numbers in a different order can change the last digits. And new package versions can change defaults. Record all three to recreate a result exactly.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: "You can't recreate last quarter's model score. What is most likely missing?",
        options: ['The notebook theme', 'A record of the data version, package versions and random seed', 'A faster GPU', 'More features'],
        answer: 1,
        why: 'Without those, the same code can give different results.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what must you record to recreate a model?',
      model: 'The code version, the data version, the package versions, the settings and the random seeds.',
      check: 'Code, data, packages, settings.',
    },
    detail: {
      mechanics: "Fix the code with Git, the packages with lock files or containers, and the data with versions or snapshots. Log every run's settings and results, so any result can be recreated exactly.",
      purpose: 'It makes results trustworthy and shareable.',
      steps: ['Commit the code and settings.', 'Fix the package versions.', 'Version the data, or record the query and the date it ran.', 'Log each experiment\'s settings and results.'],
      choices: ['MLflow or Weights & Biases for tracking experiments. Docker for packages. DVC for data.'],
      tradeoffs: ['It takes some setup, but saves far more time later.'],
      practice: ['Set random seeds. Before sharing a notebook, restart it and run everything from the top.'],
    },
  },

  'feature-stores': {
    hook: 'The same recipe in the test kitchen and the restaurant',
    oneLiner: 'The same recipe in the test kitchen and the restaurant.',
    plain: [
      'A feature store calculates features once, and serves the same definitions both for training and for live predictions. For training, it gives each feature as it was known at each moment in the past.',
      "Without one, it's easy to train a model on one version of a feature and serve it a slightly different one. That mismatch is called training–serving skew, and it quietly hurts live performance.",
    ],
    useWhen: ['Many models share features, or predictions happen in real time.'],
    watchOut: ['**Getting features "as they were at the time" right by hand is easy to get wrong.**'],
    notWhen: ['You have a single model that runs in batches. A well-tested table may be enough.'],
    inWork: 'Shared user-engagement features for both churn and recommendation models.',
    prove: [
      {
        heading: 'Features as they were at the time',
        body: [
          'For a training example on 1 March, "days since last visit" must use only visits before 1 March.',
          "If you join on the latest value instead, a visit on 10 March sneaks into a 1 March example, and the future leaks into training. A feature store does these \"as of\" lookups automatically, and serves the same definition live.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'A model does worse live than in testing, and "days since last visit" is calculated differently in each. What is this?',
        options: ['Overfitting', 'Training–serving skew', 'Concept drift', 'Underfitting'],
        answer: 1,
        why: 'Same feature name, different calculation.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what is training–serving skew?',
      model: 'When features are calculated differently during training and at prediction time, so the model sees different inputs live.',
      check: 'Different calculations in training and live.',
    },
    detail: {
      mechanics: "A feature store calculates features once, and serves the same definitions for training, using values as they were at the time, and for live predictions, using fresh values quickly. That prevents training–serving skew.",
      purpose: 'It keeps features consistent between training and live predictions.',
      steps: ['Define each feature in one place.', 'Build historical values for training.', 'Serve fresh values for live predictions.', 'Check the two for differences.'],
      tradeoffs: ['It adds infrastructure, which is worth it when many models share features.'],
      practice: ['Feast is a free, open-source option, and cloud platforms have their own.'],
    },
  },

  serving: {
    hook: 'Meal prep for the week, or cooking to order',
    oneLiner: 'Getting predictions to where decisions are made.',
    plain: [
      "Batch serving scores everyone on a schedule and stores the results, like preparing a week of meals on Sunday. Real-time serving scores each request as it comes in, like cooking to order.",
      "Batch is simpler and cheaper. Real-time is needed when the decision depends on what's happening right now, such as what someone just watched.",
    ],
    useWhen: ["You are choosing how a model's output reaches products or teams."],
    watchOut: [
      '**Real-time models have to answer quickly,** often within a fraction of a second.',
      '**Batch scores go stale** if the world moves faster than the schedule.',
    ],
    notWhen: [],
    inWork: 'Nightly churn scores in a table, versus real-time recommendations.',
    formulaExplain: {
      r: 'Throughput: how many predictions are requested each second.',
      w: 'Latency: how long each prediction takes, in seconds.',
      l: "The number of requests in progress at once, which your service must handle. This is called Little's law.",
    },
    tryIt: {
      setup: [
        { label: 'THROUGHPUT', value: '200 / s', role: 'hyper' },
        { label: 'LATENCY', value: '0.05 s', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['200 requests arrive each second, and each takes 0.05 seconds (50 ms).', 'In progress at once: 200 × 0.05 = 10.', 'If each took 0.1 seconds (100 ms) instead: 200 × 0.1 = 20.'],
        result: '10 at once, or 20 if twice as slow',
      },
      yourTurn: {
        prompt: 'A recommendation service gets 1,000 requests a second. 1,000 ms is 1 second.',
        fields: [
          { label: 'in flight at 200 ms latency =', answer: 200, role: 'param' },
          { label: 'at 50 ms =', answer: 50, role: 'param' },
        ],
        hints: ['200 ms is 0.2 seconds. Work out 1,000 × 0.2.', '1,000 × 0.05.'],
        solution: '200 at once, then 50.',
        success: 'Cutting the time per request cuts the capacity you need by the same factor.',
      },
    },
    prove: [
      {
        heading: 'Why slow outliers matter',
        body: [
          'Say a service call is slow 1% of the time. A page that makes 20 separate calls is slowed if any one of them is slow.',
          'The chance all 20 are fast is 0.99²⁰ ≈ 0.82. So about 18% of page loads are slow, even though each call is usually quick.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'A churn score drives a weekly email campaign. Which kind of serving is enough?',
        options: ['A real-time service', 'Batch scoring before each campaign', 'Scoring on users\' phones', 'None'],
        answer: 1,
        why: 'The decision happens weekly, so batch is simpler and cheaper.',
      },
    ],
    explain: {
      prompt: 'In one sentence: when do you need real-time serving?',
      model: "When the prediction must reflect what's happening at the moment of the request.",
      check: 'It depends on right now.',
    },
    detail: {
      mechanics: "Batch serving scores everyone on a schedule and stores the results. Real-time serving scores each request as it arrives. To plan capacity, the requests in progress at once equal the requests per second times the seconds each takes. That\'s the formula below.",
      purpose: 'It gets predictions to where decisions are made, in time.',
      choices: ['Batch: daily churn scores.', 'Real-time: recommendations when a page loads.', 'Streaming: scores as events happen.'],
      tradeoffs: ['Real-time is fresher, but more complex and costly.'],
      evaluate: ['Watch how long the slowest 1% to 5% of requests take, the error rate, and the cost per prediction.'],
      practice: ['Start with batch, unless freshness clearly matters.'],
    },
  },

  'ci-cd-ml': {
    hook: 'Automatic checks on a production line',
    oneLiner: 'Automatic checks before anything reaches production.',
    plain: [
      "Every time someone changes the code, automatic checks run. For machine learning, that means three kinds: tests on the code, tests on the data, and a check that the new model is at least as good as the current one on a fixed test set. Changes that pass get released automatically.",
      "It's a production line with quality control at every station. The names for it are continuous integration and continuous delivery, or CI/CD.",
    ],
    useWhen: ['A model gets updated more than occasionally.'],
    watchOut: ['**Testing only the code misses problems in the data and the model.**'],
    notWhen: ['It is a one-off analysis.'],
    inWork: 'A pipeline that blocks a release if the validation score drops.',
    prove: [
      {
        heading: 'Is the new model really better?',
        body: [
          'Score both models on the same fixed test set. Often they agree on most examples and differ on only a few hundred.',
          'On a few hundred examples, a small headline gain might just be luck. Look only at the examples where they disagree, and check whether the new model wins clearly more of those.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'Besides code tests, what should automatic checks for a model include?',
        options: ['Nothing else', "Data checks, and a comparison with the current model's scores", 'A design review', 'Only manual approval'],
        answer: 1,
        why: 'Machine learning can break through the data or the model, not just the code.',
      },
    ],
    explain: {
      prompt: 'In one sentence: why are automatic checks for machine learning different from normal software?',
      model: 'The data and the model can change and break things even when the code is exactly the same.',
      check: 'Data and model, not just code.',
    },
    detail: {
      mechanics: 'Every change triggers automatic checks: tests on the code, tests on the data, and tests that compare the new model with the current one, before anything reaches production.',
      purpose: 'It releases model changes safely and quickly.',
      steps: ['Test the code and data on every change.', 'Train and evaluate the model automatically.', 'Compare it with the live model.', 'Release gradually, first in the background, then to a small share of users, and monitor.'],
      tradeoffs: ['It takes effort to set up, but prevents expensive failures.'],
      practice: ['Block the release if the new model is worse, overall or for any important group of users.'],
    },
  },

  monitoring: {
    hook: "A car dashboard's warning lights",
    oneLiner: 'Warning lights for models in production.',
    plain: [
      'Once a model is live, watch four things. The inputs, such as their spread and how many are missing. The predictions, such as whether scores have shifted. The accuracy, once the real outcomes arrive. And the business number the model is meant to help.',
      'Alerts on these catch drift, broken pipelines and slow decay early.',
    ],
    useWhen: ['Every model in production.'],
    watchOut: [
      '**Too many noisy alerts get ignored.**',
      '**Real outcomes often arrive late.** Watch the inputs and predictions in the meantime.',
    ],
    notWhen: [],
    inWork: 'Dashboards that track the spread of predictions and live precision.',
    prove: [
      {
        heading: 'How false alarms add up',
        body: [
          'A common alert rule fires when a value is more than 3 standard deviations from normal. Even with nothing wrong, that happens about 0.27% of the time.',
          "Check 100 metrics every hour and that's about 6 or 7 false alarms a day. Fewer, better-chosen metrics, or a stricter rule, keep people trusting the alerts.",
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'The real outcomes for a churn model arrive 30 days late. What can you monitor today?',
        options: ['Nothing', 'The spread of the inputs and the predictions', 'Only accuracy', 'Only server uptime'],
        answer: 1,
        why: 'Shifts in inputs or predictions give early warning, before the outcomes confirm a drop.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what should model monitoring cover?',
      model: 'The inputs, the spread of predictions, accuracy once outcomes arrive, and the business result.',
      check: 'Inputs, outputs, accuracy, business.',
    },
    detail: {
      mechanics: 'Watch the inputs for data drift, the predictions for shifts, and, once outcomes arrive, the accuracy for concept drift. Combine statistical checks with alerts tied to business impact.',
      purpose: 'It spots model problems before users or the business do.',
      steps: ['Track the spread of the inputs.', 'Track the spread of the predictions.', 'Track accuracy once outcomes arrive.', 'Alert, and investigate.'],
      tradeoffs: ['Outcomes arrive late, so drift checks are an early warning, not proof.'],
      practice: ['Give each model a dashboard: volume, speed, drift and accuracy. Evidently is a popular open-source tool.'],
    },
  },

  retraining: {
    hook: 'A servicing schedule and logbook',
    oneLiner: 'A servicing schedule and logbook for models.',
    plain: [
      'Retrain models on a schedule, or when monitoring shows they are drifting. A model registry records every version, with its data, its scores and whether it was approved. So you can promote a new version, compare versions, or roll back.',
      'Always check a retrained model against the current one before swapping it in.',
    ],
    useWhen: ['The world your model describes keeps changing, such as viewing habits, prices or fraud tactics.'],
    watchOut: ['**Retraining on bad data spreads the problem.** Check the data first.'],
    notWhen: ['The problem is stable, and the model holds up for a long time.'],
    inWork: 'An MLflow model registry, with versions promoted step by step.',
    prove: [
      {
        heading: 'How often to retrain',
        body: [
          'Retraining often keeps a model fresh, but each retrain costs time and money. Retraining rarely is cheap, but the model decays in between.',
          'The best gap balances the two. If the model decays faster, or retraining gets cheaper, retrain more often.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'A retrained model scores slightly worse than the live one. What should happen?',
        options: ['Release it anyway', 'Keep the current model, and investigate', 'Delete both', 'Average their predictions'],
        answer: 1,
        why: 'A new version should beat, or at least match, the current one before it is promoted.',
      },
    ],
    explain: {
      prompt: 'In one sentence: what does a model registry give you?',
      model: 'A record of every model version, with how it was trained and its status, so you can compare, promote and roll back.',
      check: 'Versions, comparison, roll back.',
    },
    detail: {
      mechanics: 'Retrain on a schedule, or when monitoring triggers it. A model registry keeps every version with its data, scores and approval status, so you can promote or roll back safely.',
      purpose: 'It keeps models up to date, and every change traceable.',
      steps: ['Decide what triggers a retrain: a schedule, drift, or a drop in accuracy.', 'Retrain on fresh data.', 'Check it against the current model.', 'Register and promote it, ready to roll back.'],
      tradeoffs: ['Frequent retraining adapts quickly, but adds risk and cost.'],
      practice: ['Never promote a model automatically without automatic checks.'],
    },
  },

  'cost-latency': {
    hook: 'Taxi, bus or train',
    oneLiner: 'Every design is a trade-off between speed, cost and quality.',
    plain: [
      'A taxi is fastest, a bus is cheapest, and a train sits somewhere in between. Systems work the same way. A bigger model may be more accurate, but slower and more expensive to run. Saving repeated answers, grouping requests together and using smaller models are common compromises.',
      'Decide what "fast enough" and "good enough" mean before optimising.',
    ],
    useWhen: ['You are designing any production machine learning or AI system.'],
    watchOut: ['**Chasing the last 1% of accuracy at 10 times the cost.**'],
    notWhen: ['It is a prototype. Get it working first.'],
    inWork: 'Choosing between a large and a small AI model for tagging millions of reviews.',
    formulaExplain: {
      n: 'The number of calls, such as one per review.',
      t: 'The number of tokens per call, counting both what you send and what comes back.',
      p: 'The price, usually quoted per million tokens.',
      c: 'The total cost. Work it out before you build.',
    },
    tryIt: {
      setup: [
        { label: 'CALLS', value: '10,000', role: 'hyper' },
        { label: 'TOKENS', value: '1,000', role: 'hyper' },
        { label: 'PRICE', value: '£3 per million', role: 'gradient' },
      ],
      worked: {
        title: 'Worked example',
        steps: ['10,000 calls of 1,000 tokens each is 10,000,000 tokens: 10 million.', 'At £3 per million: 10 × £3 = £30.', 'A smaller model at £0.50 per million: 10 × £0.50 = £5.'],
        result: '£30, or £5 with the smaller model',
      },
      yourTurn: {
        prompt: 'Tag 1 million reviews, at 500 tokens each.',
        fields: [
          { label: 'cost at £2 per million tokens (£) =', answer: 1000, role: 'param' },
          { label: 'cost at £0.25 per million (£) =', answer: 125, role: 'param' },
        ],
        hints: ['That is 500 million tokens. Work out 500 × £2.', '500 × £0.25.'],
        solution: '£1,000, against £125.',
        success: "If the small model's tags pass your checks, it is eight times cheaper.",
      },
    },
    prove: [
      {
        heading: 'Cost per useful answer',
        body: [
          'Divide the cost per call by the share of answers that are right. A cheap model at £0.01 a call that is right 80% of the time costs £0.0125 per right answer.',
          'A pricier one at £0.03 that is right 95% of the time costs about £0.032 per right answer. Then compare those with what a right answer is worth to you.',
        ],
      },
    ],
    cards: [
      {
        kind: 'mcq',
        label: 'APPLY IT',
        q: 'A model is 0.5% more accurate, but 8 times more expensive to run. What should decide?',
        options: ['Always pick the more accurate one', 'What that extra 0.5% is worth, compared with the extra cost', 'Pick at random', 'Pick the newer one'],
        answer: 1,
        why: 'Accuracy is only worth what it earns.',
      },
    ],
    explain: {
      prompt: 'In one sentence: how should you choose between a bigger and a smaller model?',
      model: 'By comparing what the extra quality is worth with the extra cost and delay.',
      check: 'Value versus cost.',
    },
    detail: {
      mechanics: 'Every system trades speed, cost and quality. For AI features, the total cost is roughly the number of calls times the tokens per call times the price. That\'s the formula below. Reducing any one of them lowers the bill.',
      purpose: 'It designs systems that meet speed and budget limits.',
      steps: ['Measure the current speed and cost.', 'Find the biggest driver.', 'Try saving repeated answers, grouping requests, smaller models or fewer calls.', "Check the quality didn't drop."],
      tradeoffs: ['Bigger models are better, but slower and pricier. Saving answers is cheap, but can serve out-of-date results.'],
      practice: ['Save the answers to repeated requests, and send easy tasks to smaller models.'],
    },
  },
};
