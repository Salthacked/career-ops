// tests/fixtures/same-title-board.mjs — a local-parser fixture board.
//
// Emits TWO different postings with the SAME title under the board's own name —
<<<<<<< HEAD
// the shape of a multi-employer feed that does not name the employer (a
// recruiting agency's ATS account), where identical titles are different
// employers' jobs. Used by tests/scan-aggregator-dedup.test.mjs; no network
// involved.
=======
// the shape of a multi-employer feed (a Telegram channel, a VC portfolio board),
// where identical titles are different employers' jobs. Used by
// tests/scan-aggregator-dedup.test.mjs; no network involved.
>>>>>>> 0487963b (chore: auto-update system files to v1.38.0)
console.log(JSON.stringify([
  { title: 'Backend Engineer', url: 'https://t.me/fixturejobs/101', company: 'Fixture Feed', location: '' },
  { title: 'Backend Engineer', url: 'https://t.me/fixturejobs/102', company: 'Fixture Feed', location: '' },
]));
