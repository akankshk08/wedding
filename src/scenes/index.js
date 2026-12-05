import Approach from './Approach';
import Doors from './Doors';
import Blessing from './Blessing';
import Invitation from './Invitation';
import Vows from './Vows';
import Celebrations from './Celebrations';
import SaveTheDate from './SaveTheDate';
import Venue from './Venue';
import Closing from './Closing';

/** The scene order. `id` must match a key in weddingConfig.timings and assets.generated.json. */
export const SCENES = [
  { id: 'approach', title: 'The Approach', Component: Approach },
  { id: 'doors', title: 'The Grand Doors', Component: Doors },
  { id: 'blessing', title: 'Lakeside Blessing', Component: Blessing },
  { id: 'invitation', title: 'The Invitation', Component: Invitation },
  { id: 'vows', title: 'The Sacred Vows', Component: Vows },
  { id: 'celebrations', title: 'The Celebrations', Component: Celebrations },
  { id: 'saveTheDate', title: 'Save the Date', Component: SaveTheDate },
  { id: 'venue', title: 'The Venue', Component: Venue },
  { id: 'closing', title: 'With Love', Component: Closing },
];
