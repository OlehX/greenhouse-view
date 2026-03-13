import { ThreeGreenhousesComplex } from './components/ThreeGreenhousesComplex';
import { GreenhouseTopView } from './components/GreenhouseTopView';
import { WallCrossSection } from './components/WallCrossSection';

export default function App() {
  return (
    <div className="size-full">
      <ThreeGreenhousesComplex />

      {/* Wall Cross Section */}
      <div className="max-w-7xl mx-auto p-8">
        <WallCrossSection />
      </div>
    </div>
  );
}