module.exports = (api) => {
  api.cache(true)
  return {
    presets: ['babel-preset-expo'],
    // Las migraciones de Drizzle importan su .sql como texto (0033)
    plugins: [['inline-import', { extensions: ['.sql'] }]],
  }
}
