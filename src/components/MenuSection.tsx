import { MealType, Dish } from '@/contexts/MenuContext';
import { useLanguage } from '@/contexts/LanguageContext';
import DishCard from './DishCard';
import { Sunrise, Sun, Moon } from 'lucide-react';

interface MenuSectionProps {
  category: MealType;
  dishes: Dish[];
}

const MenuSection = ({ category, dishes }: MenuSectionProps) => {
  const { t } = useLanguage();

  const categoryInfo = {
    breakfast: {
      title: t('Morning Breakfast', 'காலை உணவு'),
      icon: Sunrise,
      gradient: 'from-primary/20 to-secondary/20',
    },
    lunch: {
      title: t('Afternoon Lunch', 'மதிய உணவு'),
      icon: Sun,
      gradient: 'from-accent/20 to-primary/20',
    },
    dinner: {
      title: t('Night Dinner', 'இரவு உணவு'),
      icon: Moon,
      gradient: 'from-secondary/20 to-accent/20',
    },
  };

  const info = categoryInfo[category];
  const Icon = info.icon;

  return (
    <section className="py-12">
      <div className={`mb-8 flex items-center gap-4 rounded-xl bg-gradient-to-r ${info.gradient} p-6`}>
        <Icon className="h-10 w-10 text-primary" />
        <h2 className="text-3xl font-bold text-foreground">{info.title}</h2>
      </div>
      
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {dishes.map(dish => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </div>
    </section>
  );
};

export default MenuSection;
