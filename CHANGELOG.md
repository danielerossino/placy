# Changelog

## [3.1.0](https://github.com/danielerossino/placy/compare/v3.0.0...v3.1.0) (2026-12-31)

### Features

- add Place Photos API ([#17](https://github.com/danielerossino/placy/issues/17)) ([60a1298](https://github.com/danielerossino/placy/commit/60a129848b755905ec0b3a4b31625ddf39bbb1157fffa78cba447d448fb49241))

## [3.0.0](https://github.com/danielerossino/placy/compare/v2.0.0...v3.0.0) (2026-12-30)

### ⚠ BREAKING CHANGES

- simplify PlacyError into a single error with kind network, http or abort ([#12](https://github.com/danielerossino/placy/issues/12))

### Features

- accept signal in autocomplete from the main entry ([#16](https://github.com/danielerossino/placy/issues/16)) ([952237a](https://github.com/danielerossino/placy/commit/952237aec52511011b3a7f85db45572a5d7ea2df5b9e229677529695b38221bf))
- add proxy mode so core functions can call a user endpoint ([#13](https://github.com/danielerossino/placy/issues/13)) ([21d41c6](https://github.com/danielerossino/placy/commit/21d41c6b78717f2a8db5e65713728ec9535bf314c4ce982ec85170b39391c009))
- return distanceMeters when autocomplete origin is set ([#15](https://github.com/danielerossino/placy/issues/15)) ([2f50480](https://github.com/danielerossino/placy/commit/2f504806d87af5fba21c08ca0dbf3d91ea0e57c35668d8c55727953a4d3434d1))

### Documentation

- center README logo and add branded header ([#14](https://github.com/danielerossino/placy/issues/14)) ([eee038d](https://github.com/danielerossino/placy/commit/eee038d3144faf8451bc75a13c9599f7b9e3877053ce23e8059ac13c311bb2a6))

### Refactors

- simplify PlacyError into a single error with kind network, http or abort ([#12](https://github.com/danielerossino/placy/issues/12)) ([1c0f958](https://github.com/danielerossino/placy/commit/1c0f958260e95ca6c4c6759e5908285b5677ce03e2a236920ce60c61b7e038fa))

## [2.0.0](https://github.com/danielerossino/placy/compare/v1.2.0...v2.0.0) (2026-12-28)

### ⚠ BREAKING CHANGES

- `PlaceFieldMask` is now `FieldMask` and `PlacePreset` is now `FieldPresets`.
- per-feature subpath exports are replaced by
  "placy" and "placy/client".

- bump the npm-minor-patch group with 6 updates ([#9](https://github.com/danielerossino/placy/issues/9)) ([09be435](https://github.com/danielerossino/placy/commit/09be4357d4d2073316566f162c957bd3d56f6f887b45f8d5e8b85575b230e795))

### Features

- consolidate exports into main and client entry points ([#10](https://github.com/danielerossino/placy/issues/10)) ([d343935](https://github.com/danielerossino/placy/commit/d34393527ee73530f38886452ac0e331a109d6a1ceff43705c0e7b5270207a27))

### Refactors

- rename field mask types to FieldMask and FieldPresets ([#11](https://github.com/danielerossino/placy/issues/11)) ([995ae75](https://github.com/danielerossino/placy/commit/995ae7533f97cc847c12441c772cfed28277b998243f9918e6f69ac12cfcf16b))

## [1.2.0](https://github.com/danielerossino/placy/compare/v1.1.0...v1.2.0) (2026-12-27)

- lighter restrictions + improved ci ([#6](https://github.com/danielerossino/placy/issues/6)) ([47f5ea6](https://github.com/danielerossino/placy/commit/47f5ea646f088fc393d52c27ac5d2d9187f26e40e02d6a362e442e0df49ef59a))

### Features

- better errors management to make it more agnostic ([#8](https://github.com/danielerossino/placy/issues/8)) ([e31feff](https://github.com/danielerossino/placy/commit/e31feff70a6aa41d2a4325b0c5450cf1ca5c26a8618e499b950b951db0e9925b))
- change sessionToken props names ([#7](https://github.com/danielerossino/placy/issues/7)) ([1a77669](https://github.com/danielerossino/placy/commit/1a7766967203b84a50e289d0bbde9cf1692f691132fc7c0d5848beda5a7af7f1))

## [1.1.0](https://github.com/danielerossino/placy/compare/v1.0.2...v1.1.0) (2026-12-24)

### Features

- change placePreset export into types ([#5](https://github.com/danielerossino/placy/issues/5)) ([af94c3b](https://github.com/danielerossino/placy/commit/af94c3b7afe046dde36ba8b173033c7073d3ac92e9b80fc609892c2024d0c0ed))

## [1.0.2](https://github.com/danielerossino/placy/compare/v1.0.1...v1.0.2) (2026-12-22)

- improve README ([7949b20](https://github.com/danielerossino/placy/commit/7949b20bb87c71c76b9c80ca5ec1ccbcef63c89185909b594d4f9f33ddfaf908))

## [1.0.1](https://github.com/danielerossino/placy/compare/v1.0.0...v1.0.1) (2026-12-22)

- update README ([e54efe6](https://github.com/danielerossino/placy/commit/e54efe613c632b9ec312d241e9a9dc6aaf224cf2ded67f70c5d8e0630bc2eba2))

## 1.0.0 (2026-12-22)

- bump @biomejs/biome ([f0cb18f](https://github.com/danielerossino/placy/commit/f0cb18fb25d44832d30ac94c888334d939eee0228f37428ec5ac9f6b6a9ba1aa))
- bump the github-actions group across 1 directory with 2 updates ([90b0897](https://github.com/danielerossino/placy/commit/90b08978502a61e4dc4a5f82823f0be7cdd4f1d91f761b51554f2b9f425d2edc))
- fix ci workflow ([dfa8727](https://github.com/danielerossino/placy/commit/dfa8727f80a71c0e0e87277b598cda4521c89f3072c4153c331f2b5dc00fc32f))
- license + esm only ([449d5a2](https://github.com/danielerossino/placy/commit/449d5a2252b19bfb405f6522397fdc1d5cfc77700979b0f996d706c8eb69449d))
- prepare for automatic release ([05ef63b](https://github.com/danielerossino/placy/commit/05ef63b9b64d3e6aece304feec90d44ae3a43e92f78ced38754d3dd42c4045df))
- rename + cjs export ([9b7b3b2](https://github.com/danielerossino/placy/commit/9b7b3b2d0fad60f7066b934a01e5eb748d08f01d160891d7931309c9c54eddd4))
- stress tests on the entire package ([688def3](https://github.com/danielerossino/placy/commit/688def31efc3f5deb8b78ee21d898c8e1626e8f9ac6cc0c592b8fdd8f2157dfa))
- type error ([63822a4](https://github.com/danielerossino/placy/commit/63822a45c2c205596eeafec56635465686428cffd9fb9431ee829cc2728f6d8a))

### Features

- add custom header ([a24afa4](https://github.com/danielerossino/placy/commit/a24afa451daedf1c77d5a3ecbd965c34dd0ea39c1bd871cdd21f574520e310ff))
- adding skills ([1fd2515](https://github.com/danielerossino/placy/commit/1fd2515e6f88189c290d27936dd4774532c8513cb8a5c5e20f99464f16ac7052))
- biome + husky ([c2d66b8](https://github.com/danielerossino/placy/commit/c2d66b81e83a4416b17ca321a4c2d12c02afcf19650fdf4a640de120dbfb201a))
- nearbySearch ([25f8984](https://github.com/danielerossino/placy/commit/25f89841f022ee28433c4eec3ac366e0c409210fcac4dc2a7372e111d5251287))
- rework ([92d1044](https://github.com/danielerossino/placy/commit/92d1044d5de6458a7c80110d993c2493cc61990536b54b843f26b12397c56749))

### Bug Fixes

- bug fixes ([ea3fff8](https://github.com/danielerossino/placy/commit/ea3fff821f8a32c45a5e1447c7d9ec33e5a5bb3d50dd7a25f87fd3d1d7f3e074))
- build command working ([d5b18f0](https://github.com/danielerossino/placy/commit/d5b18f04aef08ac0e0646ebb79679e10612783ddb8aafb1aa2864e83f08d78ed))
- emit svelte adapter properly ([5da0601](https://github.com/danielerossino/placy/commit/5da06013dfd83a95e9760455c1a96e6e71c88ee2e2e4a7d8a4aba323862a20c6))
- error handling + readme ([a2d4c83](https://github.com/danielerossino/placy/commit/a2d4c8348f2c9e92dd6bb218d4d98363b17e2760eb347813020eab915567bc50))
- formatting ([8866b52](https://github.com/danielerossino/placy/commit/8866b52d836b1a6b5c09affe957bd2b50a0c1729266760e68e53ab3b60a98e0e))
- github actions + dependabot ([9352595](https://github.com/danielerossino/placy/commit/935259524349a47650144b76a24ee07bef0fb35d1549897ce09e1e5e080f934c))
- improve errors ([b6a3449](https://github.com/danielerossino/placy/commit/b6a3449a380a659d75466557d22cf8c914010174f5ee15418b1512f1d78dbe9e))
- rename error matching pkg name ([6ed9d0b](https://github.com/danielerossino/placy/commit/6ed9d0bfd4d96bd9276b47ebf1e0b7ddb13964555b455fa33c0859b337905629))
- rename getPlaceDetails to placeDetails ([29eb2be](https://github.com/danielerossino/placy/commit/29eb2be1d400f87200aa7f2522ba344205eebe1156a9fef59b46c0d3e53119c2))
- renames following pkg name ([3616bf2](https://github.com/danielerossino/placy/commit/3616bf267a3d86470a930c67418966a69f63a7a15e4377454de75c82e0f60a7a))
- types instead of enums ([a1aad87](https://github.com/danielerossino/placy/commit/a1aad87acc973eede14338bc9679901853bfe1ddbc300e8a846010e7c8b8f283))
