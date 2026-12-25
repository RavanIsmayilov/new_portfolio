import { motion } from 'motion/react';
import { WorkCover } from './work-cover';
import type { WorkItem, WorkLabels } from './work-item';
import { WorkLinks } from './work-links';

type WorkStageProps = {
  item: WorkItem;
  labels: WorkLabels;
};

export function WorkStage({ item, labels }: WorkStageProps) {
  return (
    <section aria-label={item.name} className="order-last animate-enter md:order-0">
      <motion.div
        key={item.slug}
        initial={{ opacity: 0, filter: 'blur(6px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.3 }}
        className="grid gap-5 md:grid-cols-[2fr_3fr] md:gap-8"
      >
        <div className="flex flex-col">
          <p className="text-muted">{item.categoryName}</p>
          <h2 className="mt-1 text-balance font-serif text-display">{item.name}</h2>
          <p className="mt-3 text-pretty">{item.description}</p>
          <p className="mt-2 text-muted">{item.stack}</p>
          <WorkLinks item={item} labels={labels} />
        </div>
        <WorkCover item={item} />
      </motion.div>
    </section>
  );
}
