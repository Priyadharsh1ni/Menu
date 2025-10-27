import { useMenu } from '@/contexts/MenuContext';
import { useLanguage } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import MenuSection from '@/components/MenuSection';
import PDFGenerator from '@/components/PDFGenerator';

const Index = () => {
  const { dishes } = useMenu();
  const { t } = useLanguage();

  const breakfastDishes = dishes.filter(d => d.category === 'breakfast');
  const lunchDishes = dishes.filter(d => d.category === 'lunch');
  const dinnerDishes = dishes.filter(d => d.category === 'dinner');

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-primary via-accent to-secondary py-20">
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="mb-4 text-5xl font-bold text-white md:text-6xl">
              {t('Authentic Indian Cuisine', 'உண்மையான இந்திய உணவு')}
            </h1>
            <p className="mb-8 text-xl text-white/90">
              {t(
                'Experience traditional South Indian flavors crafted with love and authentic spices',
                'பாரம்பரிய தென்னிந்திய சுவைகளை அன்பு மற்றும் உண்மையான மசாலாக்களுடன் அனுபவிக்கவும்'
              )}
            </p>
            <PDFGenerator />
          </div>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]" />
      </section>

      {/* Menu Sections */}
      <div className="container py-12">
        {breakfastDishes.length > 0 && (
          <MenuSection category="breakfast" dishes={breakfastDishes} />
        )}
        
        {lunchDishes.length > 0 && (
          <MenuSection category="lunch" dishes={lunchDishes} />
        )}
        
        {dinnerDishes.length > 0 && (
          <MenuSection category="dinner" dishes={dinnerDishes} />
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/50 py-8">
        <div className="container text-center">
          <p className="text-sm text-muted-foreground">
            {t(
              '© 2024 Nilgiri Catering Service. All rights reserved.',
              '© 2024 நீலகிரி கேட்டரிங் சர்வீஸ். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'
            )}
          </p>
          <p className="mt-2 text-sm font-medium text-foreground">
            WhatsApp: +91 9876543210
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
