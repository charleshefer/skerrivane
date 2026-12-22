// Names the trading game shows, from app/WORLD.md. Ids (the keys) are used by rules.js, so keep them.
const TRADE_WORLD = {
  coin: { big: 'glims', small: 'sparks' }, // 100 sparks = 1 glim
  goods: {
    jam:     { name: 'jar of thunder jam', plural: 'jars of thunder jam', short: 'Thunder jam', colour: '#c2456b' },
    rope:    { name: 'coil of humming rope', plural: 'coils of humming rope', short: 'Humming rope', colour: '#8b68b8' },
    lantern: { name: 'deck lantern', plural: 'deck lanterns', short: 'Deck lantern', colour: '#f0a35e' },
    glass:   { name: 'weather glass', plural: 'weather glasses', short: 'Weather glass', colour: '#5b9bdb' }
  },
  islands: {
    loomhaven: { name: 'Loomhaven', colour: '#7d5ba6' }, plumbline: { name: 'Plumbline Quay', colour: '#1f8a8a' },
    highcorner: { name: 'Highcorner', colour: '#4f8fd0' }, tallygarden: { name: 'Tallygarden', colour: '#6a9a3f' },
    mayberock: { name: 'Maybe Rock', colour: '#5a549c' }
  },
  sea: { calm: 'Calm', choppy: 'Choppy', squall: 'Squall' },
  upgrades: {
    hold: { name: 'a bigger hold', title: 'Bigger hold', does: 'Carry 10 kg more on every trip.' },
    tarp: { name: 'a stout tarpaulin', title: 'Stout tarpaulin', does: 'Squalls cost you half as much cargo.' },
    bell: { name: 'a brass bell', title: 'Brass bell', does: 'Every raft hears you coming and buys 5 more of each thing.' }
  },
  goals: ['a new wick', 'a barrel of lamp oil', 'a polished lens', 'a whole winter of light']
};
if (typeof module !== 'undefined') module.exports = TRADE_WORLD;
