import { createTamagui } from 'tamagui'
import { config as defaultConfig } from '@tamagui/config/v3'

// Create the Tamagui configuration
const tamaguiConfig = createTamagui(defaultConfig)

export type Conf = typeof tamaguiConfig

declare module 'tamagui' {
  interface TamaguiCustomConfig extends Conf {}
}

export default tamaguiConfig

