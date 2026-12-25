import { useState } from 'react';

import preview from '#storybook/preview';

import { ServiceGrid, ServiceShortcut, ServiceShortcuts, ServiceTile } from './service-tile';

const services = ['Netflix', 'Spotify', 'YouTube Premium', 'iCloud+', 'Disney+', 'HBO Max', 'Audible'];

function SelectableGrid({ names }: { names: string[] }) {
  const [selected, setSelected] = useState([names[1]]);

  return (
    <ServiceGrid>
      {names.map((name) => (
        <ServiceTile
          key={name}
          name={name}
          selected={selected.includes(name)}
          onPress={() =>
            setSelected((current) =>
              current.includes(name) ? current.filter((item) => item !== name) : [...current, name],
            )
          }
        />
      ))}
    </ServiceGrid>
  );
}

const meta = preview.meta({ title: 'Lists and data/Services', component: ServiceTile });

export const Grid = meta.story({ render: () => <SelectableGrid names={services} /> });
export const GridLongCzech = meta.story({
  render: () => <SelectableGrid names={['Předplatné novin', 'Kočičí granule měsíčně', 'O2 TV']} />,
});
export const Shortcuts = meta.story({
  render: () => (
    <ServiceShortcuts>
      {services.map((name) => (
        <ServiceShortcut key={name} name={name} onPress={() => {}} />
      ))}
    </ServiceShortcuts>
  ),
});
