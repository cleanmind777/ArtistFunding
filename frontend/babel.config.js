module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: [
    ['@babel/plugin-transform-private-methods', { loose: true }],
    [
      'module-resolver',
      {
        root: ['./'],
        alias: {
          '@src': './src',
          '@components': './src/components',
          '@screens': './src/screens',
          '@theme': './src/theme',
          '@navigation': './src/navigation',
          '@assets': './src/assets',
          '@providers': './src/providers',
          '@store': './src/store',
          '@services': './src/services',
          '@utils': './src/utils'
        }
      }
    ]
  ]
};

