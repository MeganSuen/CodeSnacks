import { basicCards } from './basics.ts'
import { collectionCards } from './collections.ts'
import { controlFlowCards } from './controlFlow.ts'
import { errorAndFileCards } from './errorsAndFiles.ts'
import { functionCards } from './functions.ts'
import { moduleAndObjectCards } from './modulesAndObjects.ts'
import { stringCards } from './strings.ts'

export { categories } from './types.ts'
export type { Card, CardDetail, Category } from './types.ts'

export const cards = [
  ...basicCards,
  ...stringCards,
  ...collectionCards,
  ...controlFlowCards,
  ...functionCards,
  ...errorAndFileCards,
  ...moduleAndObjectCards,
]
