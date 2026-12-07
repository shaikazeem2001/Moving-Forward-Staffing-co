// Central place for environment configuration.
export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  clientOrigins: (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean),
  ghlGateFormUrl:
    process.env.GHL_GATE_FORM_URL || 'https://link.poisemediaco.com/widget/form/H7m62UZF4aMgDwEp61Sw',
};
