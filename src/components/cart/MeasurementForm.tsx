import { useCart } from '../../context/CartContext';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs';
import { UserMeasurements } from '../../types';
import { toast } from 'sonner';

const MeasurementForm = () => {
  const { measurements, updateMeasurements } = useCart();

  const handleChange = (field: keyof UserMeasurements, value: string) => {
    const numValue = value === '' ? undefined : parseFloat(value);
    updateMeasurements({ ...measurements, [field]: numValue });
  };

  const setUnit = (unit: 'cm' | 'in') => {
    updateMeasurements({ ...measurements, unit });
  };

  const saveMeasurements = () => {
    toast.success('Your measurement profile has been updated.');
  };

  return (
    <div className="space-y-8 rounded-lg border bg-muted/30 p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-bold uppercase tracking-tighter">Your Measurement Profile</h3>
          <p className="text-sm text-muted-foreground">Save your details for a perfect fit.</p>
        </div>
        <Tabs value={measurements.unit} onValueChange={(v) => setUnit(v as 'cm' | 'in')}>
          <TabsList className="grid w-[120px] grid-cols-2">
            <TabsTrigger value="cm" className="text-xs">CM</TabsTrigger>
            <TabsTrigger value="in" className="text-xs">IN</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { id: 'neck', label: 'Neck' },
          { id: 'chest', label: 'Chest' },
          { id: 'waist', label: 'Waist' },
          { id: 'hips', label: 'Hips' },
          { id: 'sleeve', label: 'Sleeve Length' },
          { id: 'inseam', label: 'Inseam' },
        ].map((field) => (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.id} className="text-xs font-bold uppercase tracking-wider">
              {field.label} ({measurements.unit})
            </Label>
            <Input
              id={field.id}
              type="number"
              placeholder="0.0"
              className="rounded-none border-primary/20 bg-background"
              value={measurements[field.id as keyof UserMeasurements] || ''}
              onChange={(e) => handleChange(field.id as keyof UserMeasurements, e.target.value)}
            />
          </div>
        ))}
      </div>

      <div className="pt-4">
        <Button onClick={saveMeasurements} className="w-full sm:w-auto px-10 rounded-none uppercase text-xs font-bold tracking-widest">
          Save Profile
        </Button>
      </div>

      <div className="rounded border border-primary/10 bg-primary/5 p-4 text-[10px] uppercase leading-loose tracking-widest text-muted-foreground">
        <p className="font-bold text-primary mb-2">How to measure:</p>
        <ul className="list-inside list-disc space-y-1">
          <li>Neck: Around the base of your neck where a collar sits.</li>
          <li>Chest: Around the fullest part of your chest, under the arms.</li>
          <li>Waist: Around your natural waistline, where you normally wear trousers.</li>
          <li>Hips: Around the fullest part of your hips.</li>
          <li>Sleeve: From the shoulder tip down to your wrist.</li>
        </ul>
      </div>
    </div>
  );
};

export default MeasurementForm;
