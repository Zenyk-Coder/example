import { CoreProjectStrategy } from './base.strategy';
import { ProjectCStrategy } from './project-c.strategy';
import { ProjectAStrategy } from './project-a.strategy';
import { ProjectDStrategy } from './project-d.strategy';
import { ProjectBStrategy } from './project-b.strategy';

//just add new strategy here and that's all, it will work
export const STRATEGIES = [
  new ProjectCStrategy(),
  new ProjectAStrategy(),
  new ProjectDStrategy(),
  new ProjectBStrategy(),
];

export const STRATEGY_MAPPER: Record<string, CoreProjectStrategy> = {};
for (const strategy of STRATEGIES) {
  STRATEGY_MAPPER[strategy.projectName] = strategy;
}
