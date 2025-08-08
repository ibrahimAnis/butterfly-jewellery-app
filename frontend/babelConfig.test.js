import babelConfig from './babel.config.mjs';

describe('babel.config.js', () => {
  // Mock the api object with a cache method
  const mockApi = {
    cache: jest.fn(),
  };

  test('should export a function', () => {
    expect(typeof babelConfig).toBe('function');
  });

  test('should call api.cache with true', () => {
    babelConfig(mockApi);
    expect(mockApi.cache).toHaveBeenCalledWith(true);
  });

  test('should return the correct Babel configuration', () => {
    const config = babelConfig(mockApi);
    expect(config).toEqual({
      presets: ['babel-preset-expo'],
      plugins: ['@babel/plugin-transform-runtime'],
    });
  });
});