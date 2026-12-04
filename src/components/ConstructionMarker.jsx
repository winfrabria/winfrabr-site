import { useEffect, useRef } from 'react';
import { ArrowUpRightIcon as ArrowUpRight } from './Icons';
import { PROCESS } from '../content';
import './ConstructionMarker.css';

// Coordinates of the blue connector in the existing 1774 × 887 illustration.
// The pin climbs each riser, then returns to the connector before moving on.
const points = [[303,744],[651,651],[651,608],[651,651],[1026,521],[1026,479],[1026,521],[1377,402],[1377,360]];
const distances = [0];
points.slice(1).forEach((point,index) => distances.push(distances[index] + Math.hypot(point[0]-points[index][0],point[1]-points[index][1])));
const stops = [0,2,5,8].map(index => distances[index]);
function positionAt(distance) {
  const target = Math.min(distances.at(-1), Math.max(0,distance));
  const index = Math.max(1,distances.findIndex(value => value >= target));
  const ratio = (target-distances[index-1])/(distances[index]-distances[index-1]);
  return points[index-1].map((value,axis) => value+(points[index][axis]-value)*ratio);
}

export function ConstructionMarker({ stage, onStage, motion }) {
  const marker = useRef(null);
  const distance = useRef(stops[stage]);
  const initial = useRef(positionAt(stops[stage]));
  useEffect(() => {
    const target = stops[stage], start = distance.current;
    let frame = 0;
    function place(value) {
      distance.current = value;
      const [x,y] = positionAt(value);
      marker.current?.style.setProperty('left',x/1774*100+'%');
      marker.current?.style.setProperty('top',y/887*100+'%');
    }
    if (!motion || !window.requestAnimationFrame || start === target) { place(target); return; }
    const began = performance.now(), duration = Math.min(1100,600+Math.abs(target-start)*.3);
    function tick(now) {
      const progress = Math.min(1,(now-began)/duration);
      const ease = progress < .5 ? 4*progress**3 : 1-(-2*progress+2)**3/2;
      place(start+(target-start)*ease);
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    }
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  },[stage,motion]);
  const next = (stage + 1) % PROCESS.length;
  return <button type="button" ref={marker} className="construction-marker"
    style={{left:initial.current[0]/1774*100+'%',top:initial.current[1]/887*100+'%'}}
    onClick={() => onStage(next)} aria-label={'Avançar para '+PROCESS[next].title}><ArrowUpRight size={19} weight="regular" /></button>;
}
