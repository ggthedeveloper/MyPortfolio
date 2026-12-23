import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Cpu, Flask, Gauge } from '@phosphor-icons/react';

type DatasetKey = 'SST-2' | 'QNLI' | 'AG News';

const DATASET_METRICS: Record<
  DatasetKey,
  {
    model: string;
    baseline: string;
    pruned50: string;
    delta50: string;
    speedup50: string;
    highlight75?: string;
  }
> = {
  'SST-2': {
    model: 'BERT-base · CoFi Structured Pruning',
    baseline: '93.23%',
    pruned50: '92.18%',
    delta50: '-1.05 pts',
    speedup50: '1.42x',
    highlight75: 'At 75% pruning: 3.8x compression, 1.89x speedup, 91.06% accuracy (-2.17 pts).',
  },
  QNLI: {
    model: 'BERT-base · CoFi Structured Pruning',
    baseline: '91.40%',
    pruned50: '90.26%',
    delta50: '-1.14 pts',
    speedup50: '1.31x',
  },
  'AG News': {
    model: 'BERT-base · DistilBERT · GPT-2',
    baseline: '94.60%',
    pruned50: '93.75%',
    delta50: '-0.85 pts',
    speedup50: '1.57x',
  },
};

export function ResearchSection() {
  const [selectedDataset, setSelectedDataset] = useState<DatasetKey>('SST-2');
  const reduce = useReducedMotion();
  const data = DATASET_METRICS[selectedDataset];

  return (
    <section id="research" className="border-t border-neutral-200 dark:border-neutral-200 dark:border-white/[0.08] py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <h2 className="text-3xl font-bold tracking-tight text-neutral-950 dark:text-neutral-100 sm:text-4xl">
            Structured Transformer compression at IIT Bhubaneswar
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-700 dark:text-neutral-400">
            Implemented CoFi coarse- and fine-grained pruning pipelines in PyTorch and Hugging Face
            for BERT-base, DistilBERT, and GPT-2 across 10% to 90% sparsity ratios.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Interactive Benchmark Console */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="glass-panel rounded-xl p-6 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200/[0.08] pb-4">
              <div className="flex items-center gap-2.5">
                <Flask size={18} className="text-emerald-700 dark:text-emerald-400" />
                <span className="font-mono text-xs font-medium text-neutral-900 dark:text-neutral-200">{data.model}</span>
              </div>

              <div className="flex items-center gap-1.5 rounded-lg bg-neutral-100 dark:bg-white/[0.04] p-1">
                {(['SST-2', 'QNLI', 'AG News'] as DatasetKey[]).map((ds) => (
                  <button
                    key={ds}
                    type="button"
                    onClick={() => setSelectedDataset(ds)}
                    className={`rounded-md px-3 py-1 font-mono text-xs transition-colors ${
                      selectedDataset === ds
                        ? 'bg-emerald-600 font-semibold text-white dark:bg-emerald-400 dark:text-neutral-950'
                        : 'text-neutral-700 dark:text-neutral-400 hover:text-neutral-950 dark:text-neutral-100'
                    }`}
                  >
                    {ds}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-200 dark:border-white/[0.08] bg-neutral-50 dark:bg-white/[0.02] p-4">
                <p className="font-mono text-[11px] text-neutral-600 dark:text-neutral-600 dark:text-neutral-500">Baseline</p>
                <p className="mt-1.5 font-mono text-xl font-semibold text-neutral-950 dark:text-neutral-100 tabular-nums">
                  {data.baseline}
                </p>
              </div>
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-200 dark:border-white/[0.08] bg-neutral-50 dark:bg-white/[0.02] p-4">
                <p className="font-mono text-[11px] text-neutral-600 dark:text-neutral-600 dark:text-neutral-500">50% Pruned</p>
                <p className="mt-1.5 font-mono text-xl font-semibold text-emerald-700 dark:text-emerald-300 tabular-nums">
                  {data.pruned50}
                </p>
              </div>
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-200 dark:border-white/[0.08] bg-neutral-50 dark:bg-white/[0.02] p-4">
                <p className="font-mono text-[11px] text-neutral-600 dark:text-neutral-600 dark:text-neutral-500">Acc Delta</p>
                <p className="mt-1.5 font-mono text-xl font-semibold text-neutral-950 dark:text-neutral-100 tabular-nums">
                  {data.delta50}
                </p>
              </div>
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-200 dark:border-white/[0.08] bg-neutral-50 dark:bg-white/[0.02] p-4">
                <p className="font-mono text-[11px] text-neutral-600 dark:text-neutral-600 dark:text-neutral-500">Speedup</p>
                <p className="mt-1.5 font-mono text-xl font-semibold text-emerald-700 dark:text-emerald-300 tabular-nums">
                  {data.speedup50}
                </p>
              </div>
            </div>

            <p className="mt-5 rounded-lg border border-emerald-600/25 dark:border-emerald-400/20 bg-emerald-500/[0.08] dark:bg-emerald-400/[0.05] px-4 py-3 font-mono text-xs leading-relaxed text-emerald-800 dark:text-emerald-200">
              {data.highlight75 ??
                'At 50% pruning ratio, BERT-base stayed within 1.14 accuracy points across SST-2, QNLI, and AG News with 1.19x to 1.57x faster inference.'}
            </p>
          </motion.div>

          {/* Right: 2 Stacked Key Research Outcomes */}
          <div className="grid grid-cols-1 gap-6 lg:col-span-5">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-xl border border-neutral-200/[0.10] bg-white dark:bg-neutral-900/50 p-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-700 dark:text-emerald-400">
                  <Gauge size={20} />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-neutral-950 dark:text-neutral-100">3.8x Model Compression</h3>
                  <p className="font-mono text-xs text-neutral-700 dark:text-neutral-400">75% Sparsity · SST-2 Benchmark</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-400">
                Delivered 1.89x faster inference on SST-2 while keeping accuracy at 91.06% against a
                93.23% dense baseline.
              </p>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="rounded-xl border border-neutral-200/[0.10] bg-white dark:bg-neutral-900/50 p-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-700 dark:text-emerald-400">
                  <Cpu size={20} />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-neutral-950 dark:text-neutral-100">
                    Multi-Architecture Evaluation
                  </h3>
                  <p className="font-mono text-xs text-neutral-700 dark:text-neutral-400">BERT-base · DistilBERT · GPT-2</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-400">
                Evaluated coarse- and fine-grained attention head and FFN pruning across both IIT
                Bhubaneswar and SRM University AP fellowships.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
