import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Languages } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Header = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-primary">
              {t('Nilgiri Catering Service', 'நீலகிரி கேட்டரிங் சர்வீஸ்')}
            </h1>
            <p className="text-xs text-muted-foreground">
              {t('Authentic Indian Cuisine', 'தமிழ் உணவு')}
            </p>
          </div>
        </Link>
        
        <nav className="flex items-center gap-4">
          <Link to="/">
            <Button 
              variant={location.pathname === '/' ? 'default' : 'ghost'}
              className="transition-all"
            >
              {t('Menu', 'மெனு')}
            </Button>
          </Link>
          <Link to="/manage">
            <Button 
              variant={location.pathname === '/manage' ? 'default' : 'ghost'}
              className="transition-all"
            >
              {t('Manage', 'நிர்வகி')}
            </Button>
          </Link>
          <Button 
            variant="outline" 
            size="icon" 
            onClick={toggleLanguage}
            className="transition-all hover:bg-primary hover:text-primary-foreground"
          >
            <Languages className="h-4 w-4" />
            <span className="ml-2 text-xs">{language === 'en' ? 'த' : 'EN'}</span>
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
