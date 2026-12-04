import { useState } from 'react';
import { SolutionGallery } from './SolutionGallery';

export function ServicePicker({ selected, onSelect, onContact }) {
  const [localChoice, setLocalChoice] = useState(null);
  return <SolutionGallery selected={selected === undefined ? localChoice : selected}
    onSelect={item => { setLocalChoice(item); onSelect?.(item); }} onContact={onContact} />;
}
