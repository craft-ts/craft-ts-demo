import craftRules from '@craft-ts/dev-tools/oxlint-rules';

export const craftDemoRules = {
  ...craftRules.configs.recommended.rules,
  // The demo is where the declarative patterns are taught, so it holds them.
  ...craftRules.configs.declarative.rules,
};
