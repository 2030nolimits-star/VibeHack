import { PLAYER_COLORS } from './constants.js'

export const DEMO_CHARACTERS = [
  {
    id: 'demo_1',
    name: 'Alex',
    color: PLAYER_COLORS[0],
    answers: {
      groupChatEnergy: 'chaos_goblin',
      conflictStyle: 'petty_revenge',
      restaurantVibes: 'decides_for_everyone',
      humorStyle: 'chaotic_unhinged',
      arguingStyle: 'gets_louder',
      toxicTrait: 'always_late',
      signaturePhrase: 'no_but_wait',
    },
  },
  {
    id: 'demo_2',
    name: 'Jordan',
    color: PLAYER_COLORS[1],
    answers: {
      groupChatEnergy: 'mom_friend',
      conflictStyle: 'paragraph_attack',
      restaurantVibes: 'has_backups',
      humorStyle: 'dry_deadpan',
      arguingStyle: 'paragraph_attack',
      toxicTrait: 'oversharer',
      signaturePhrase: 'literally',
    },
  },
  {
    id: 'demo_3',
    name: 'Sam',
    color: PLAYER_COLORS[2],
    answers: {
      groupChatEnergy: 'lurker',
      conflictStyle: 'cry_then_laugh',
      restaurantVibes: 'im_easy',
      humorStyle: 'dark_twisted',
      arguingStyle: 'silent_treatment',
      toxicTrait: 'cancels',
      signaturePhrase: 'its_giving',
    },
  },
]
