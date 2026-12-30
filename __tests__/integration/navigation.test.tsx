import { Slot } from 'expo-router';
import { renderRouter, screen, testRouter } from 'expo-router/testing-library';

describe('app routes', () => {
  it('opens on the home screen and navigates to explore', async () => {
    await renderRouter({ appDir: 'src/app', overrides: { _layout: () => <Slot /> } }, { initialUrl: '/' });

    expect(await screen.findByText('Welcome to Expo')).toBeOnTheScreen();
    expect(screen).toHavePathname('/');

    await testRouter.push('/explore');

    expect(screen).toHavePathname('/explore');
    expect(await screen.findByText('File-based routing')).toBeOnTheScreen();
  });
});
