import { render, screen } from '@testing-library/react-native';

import { HintRow } from '@/components/hint-row';

describe('HintRow', () => {
  it('points at the home screen file by default', async () => {
    await render(<HintRow />);

    expect(screen.getByText('Try editing')).toBeOnTheScreen();
    expect(screen.getByText('src/app/index.tsx')).toBeOnTheScreen();
  });

  it('shows the given title and hint', async () => {
    await render(<HintRow title="Fresh start" hint="npm run reset-project" />);

    expect(screen.getByText('Fresh start')).toBeOnTheScreen();
    expect(screen.getByText('npm run reset-project')).toBeOnTheScreen();
  });
});
