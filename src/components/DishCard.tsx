import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Dish } from '@/contexts/MenuContext';

interface DishCardProps {
  dish: Dish;
  onDelete?: (id: string) => void;
  showDelete?: boolean;
}

const DishCard = ({ dish, onDelete, showDelete = false }: DishCardProps) => {
  const { language } = useLanguage();

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1" style={{ boxShadow: 'var(--shadow-elegant)' }}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">
              {language === 'en' ? dish.name : dish.nameTamil}
            </CardTitle>
            <CardDescription className="mt-2">
              {language === 'en' ? dish.description : dish.descriptionTamil}
            </CardDescription>
          </div>
          {showDelete && onDelete && (
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => onDelete(dish.id)}
              className="hover:bg-destructive hover:text-destructive-foreground"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <Badge variant={dish.isVeg ? 'secondary' : 'outline'}>
          {dish.isVeg ? (language === 'en' ? '🥬 Veg' : '🥬 சைவ') : (language === 'en' ? '🍗 Non-Veg' : '🍗 அசைவ')}
        </Badge>
      </CardContent>
    </Card>
  );
};

export default DishCard;
