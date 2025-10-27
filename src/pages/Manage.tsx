import { useState } from 'react';
import { useMenu, MealType } from '@/contexts/MenuContext';
import { useLanguage } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import DishCard from '@/components/DishCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { Plus } from 'lucide-react';

const Manage = () => {
  const { dishes, addDish, removeDish } = useMenu();
  const { t } = useLanguage();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    nameTamil: '',
    description: '',
    descriptionTamil: '',
    category: 'breakfast' as MealType,
    isVeg: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.nameTamil || !formData.description || !formData.descriptionTamil) {
      toast({
        title: t('Error', 'பிழை'),
        description: t('Please fill all fields', 'அனைத்து புலங்களையும் நிரப்பவும்'),
        variant: 'destructive',
      });
      return;
    }

    addDish(formData);
    
    setFormData({
      name: '',
      nameTamil: '',
      description: '',
      descriptionTamil: '',
      category: 'breakfast',
      isVeg: true,
    });

    toast({
      title: t('Success!', 'வெற்றி!'),
      description: t('Dish added successfully', 'உணவு வெற்றிகரமாக சேர்க்கப்பட்டது'),
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container py-12">
        <h1 className="mb-8 text-4xl font-bold text-foreground">
          {t('Manage Menu', 'மெனுவை நிர்வகிக்கவும்')}
        </h1>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Add Dish Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                {t('Add New Dish', 'புதிய உணவைச் சேர்க்கவும்')}
              </CardTitle>
              <CardDescription>
                {t('Fill in the details to add a new dish to the menu', 'மெனுவில் புதிய உணவைச் சேர்க்க விவரங்களை நிரப்பவும்')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">{t('Dish Name (English)', 'உணவு பெயர் (ஆங்கிலம்)')}</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={t('e.g., Masala Dosa', 'எ.கா., மசாலா தோசை')}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="nameTamil">{t('Dish Name (Tamil)', 'உணவு பெயர் (தமிழ்)')}</Label>
                  <Input
                    id="nameTamil"
                    value={formData.nameTamil}
                    onChange={(e) => setFormData({ ...formData, nameTamil: e.target.value })}
                    placeholder="மசாலா தோசை"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">{t('Description (English)', 'விளக்கம் (ஆங்கிலம்)')}</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder={t('Describe the dish...', 'உணவை விவரிக்கவும்...')}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="descriptionTamil">{t('Description (Tamil)', 'விளக்கம் (தமிழ்)')}</Label>
                  <Textarea
                    id="descriptionTamil"
                    value={formData.descriptionTamil}
                    onChange={(e) => setFormData({ ...formData, descriptionTamil: e.target.value })}
                    placeholder="உணவை விவரிக்கவும்..."
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">{t('Meal Category', 'உணவு வகை')}</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value: MealType) => setFormData({ ...formData, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="breakfast">{t('Breakfast', 'காலை உணவு')}</SelectItem>
                      <SelectItem value="lunch">{t('Lunch', 'மதிய உணவு')}</SelectItem>
                      <SelectItem value="dinner">{t('Dinner', 'இரவு உணவு')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <Label htmlFor="isVeg" className="cursor-pointer">
                    {t('Vegetarian', 'சைவ உணவு')}
                  </Label>
                  <Switch
                    id="isVeg"
                    checked={formData.isVeg}
                    onCheckedChange={(checked) => setFormData({ ...formData, isVeg: checked })}
                  />
                </div>

                <Button type="submit" className="w-full" size="lg">
                  <Plus className="mr-2 h-4 w-4" />
                  {t('Add Dish', 'உணவைச் சேர்க்கவும்')}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Current Dishes */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">
              {t('Current Dishes', 'தற்போதைய உணவுகள்')} ({dishes.length})
            </h2>
            
            <div className="space-y-4">
              {dishes.map(dish => (
                <DishCard 
                  key={dish.id} 
                  dish={dish} 
                  onDelete={removeDish}
                  showDelete
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Manage;
