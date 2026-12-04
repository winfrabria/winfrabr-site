import {
  SiteDemo,
  SystemDemo,
  AppDemo,
  AutomationDemo,
} from '../src/components/ServiceExamples.jsx';
export default function Exemplo({ tipo }) {
  const View = [SiteDemo, SystemDemo, AppDemo, AutomationDemo][tipo];
  return (
    <div className={'exemplo-real solution-' + ['sites', 'systems', 'apps', 'ai'][tipo]}>
      <View />
    </div>
  );
}
