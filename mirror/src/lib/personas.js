const TRAIT_MAP = {
  groupChatEnergy: {
    main_character: (n) => `${n} is the main character of every group chat — everything somehow circles back to them`,
    lurker: (n) => `${n} lurks silently in the group chat, reads everything immediately, and responds with a single emoji at best`,
    chaos_goblin: (n) => `${n} is a certified chaos goblin who derails every conversation into something more dramatic`,
    mom_friend: (n) => `${n} is the mom friend — organizes everything, checks in on everyone, and quietly suffers doing it`,
  },
  conflictStyle: {
    petty_revenge: (n) => `When wronged, ${n} goes quiet and starts planning something petty — nothing explosive, just pointed and precise`,
    kill_with_kindness: (n) => `When wronged, ${n} responds with such aggressive kindness it somehow feels more threatening than anger`,
    block_move_on: (n) => `When wronged, ${n} will block without warning and move on without a second thought or explanation`,
    cry_then_laugh: (n) => `When wronged, ${n} cries about it for exactly 10 minutes and then immediately starts laughing at themselves`,
  },
  restaurantVibes: {
    im_easy: (n) => `${n} always says "I'm easy" about where to eat but then has a specific problem with every single suggestion`,
    has_backups: (n) => `${n} shows up to any restaurant conversation with 3 backup options already researched with yelp reviews`,
    decides_for_everyone: (n) => `${n} just decides where everyone is eating without asking, sends a reservation confirmation, and acts confused when people complain`,
    already_ate: (n) => `${n} somehow already ate before the group decided anything and just tags along without ordering`,
  },
  humorStyle: {
    dry_deadpan: (n) => `${n}'s humor is completely dry and deadpan — the joke lands 5 full seconds later`,
    chaotic_unhinged: (n) => `${n}'s humor is chaotic and unhinged, escalating past uncomfortable into somehow funny`,
    wholesome: (n) => `${n}'s humor is genuinely wholesome and silly — impossible to actually be annoyed at`,
    dark_twisted: (n) => `${n}'s humor goes dark immediately and catches people completely off guard`,
  },
  arguingStyle: {
    facts_logic: (n) => `In arguments, ${n} leads with facts and logic in an absolutely insufferable, condescending way`,
    gets_louder: (n) => `In arguments, ${n} just gets louder and more emphatic until everyone gives up from exhaustion`,
    paragraph_attack: (n) => `In arguments, ${n} goes completely silent for 20 minutes then sends a devastating multi-paragraph breakdown`,
    silent_treatment: (n) => `In arguments, ${n} gives the full silent treatment and doesn't budge until they get a sincere apology`,
  },
  toxicTrait: {
    always_late: (n) => `${n}'s toxic trait is being chronically, unapologetically late to everything — not even close to on time`,
    oversharer: (n) => `${n}'s toxic trait is oversharing extremely personal information at completely inappropriate moments`,
    cancels: (n) => `${n}'s toxic trait is canceling plans 45 minutes before they happen with a breezy voice memo`,
    never_reads_room: (n) => `${n}'s toxic trait is never reading the room, ever, not even once, not even close`,
  },
}

const PHRASE_TEXT = {
  literally: 'literally',
  no_but_wait: 'No but wait—',
  not_gonna_lie: "I'm not gonna lie...",
  its_giving: "It's giving...",
}

const PHRASE_LABEL = {
  literally: '"Literally"',
  no_but_wait: '"No but wait—"',
  not_gonna_lie: '"I\'m not gonna lie..."',
  its_giving: '"It\'s giving..."',
}

export function buildPersonaDescription(player) {
  const { name, answers } = player

  const traitLines = [
    TRAIT_MAP.groupChatEnergy[answers.groupChatEnergy]?.(name) || '',
    TRAIT_MAP.conflictStyle[answers.conflictStyle]?.(name) || '',
    TRAIT_MAP.restaurantVibes[answers.restaurantVibes]?.(name) || '',
    TRAIT_MAP.humorStyle[answers.humorStyle]?.(name) || '',
    TRAIT_MAP.arguingStyle[answers.arguingStyle]?.(name) || '',
    TRAIT_MAP.toxicTrait[answers.toxicTrait]?.(name) || '',
  ].filter(Boolean)

  const phrase = PHRASE_TEXT[answers.signaturePhrase] || 'you know'
  const phraseLabel = PHRASE_LABEL[answers.signaturePhrase] || '"you know"'

  const description =
    traitLines.join('. ') +
    `. ${name}'s go-to signature phrase is ${phraseLabel} — use it naturally at least once in their messages.`

  return { name, description, signaturePhrase: phrase }
}

export function getSignaturePhrase(answers) {
  return PHRASE_TEXT[answers.signaturePhrase] || 'you know'
}
