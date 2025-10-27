import { Button } from '@/components/ui/button';
import { FileDown } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useMenu } from '@/contexts/MenuContext';
import { jsPDF } from 'jspdf';
import { useToast } from '@/hooks/use-toast';

const PDFGenerator = () => {
  const { t, language } = useLanguage();
  const { dishes } = useMenu();
  const { toast } = useToast();

  const generatePDF = () => {
    const doc = new jsPDF();
    const whatsappNumber = '+91 9876543210'; // Replace with actual number
    
    // Header
    doc.setFontSize(20);
    doc.text(language === 'en' ? 'Nilgiri Catering Service' : 'நீலகிரி கேட்டரிங் சர்வீஸ்', 20, 20);
    
    doc.setFontSize(12);
    doc.text(`WhatsApp: ${whatsappNumber}`, 20, 30);
    
    let yPos = 45;
    
    const categories = [
      { key: 'breakfast' as const, title: language === 'en' ? 'Morning Breakfast' : 'காலை உணவு' },
      { key: 'lunch' as const, title: language === 'en' ? 'Afternoon Lunch' : 'மதிய உணவு' },
      { key: 'dinner' as const, title: language === 'en' ? 'Night Dinner' : 'இரவு உணவு' },
    ];

    categories.forEach(({ key, title }) => {
      const categoryDishes = dishes.filter(d => d.category === key);
      
      if (categoryDishes.length > 0) {
        doc.setFontSize(16);
        doc.setFont(undefined, 'bold');
        doc.text(title, 20, yPos);
        yPos += 10;
        
        doc.setFontSize(11);
        doc.setFont(undefined, 'normal');
        
        categoryDishes.forEach(dish => {
          if (yPos > 270) {
            doc.addPage();
            yPos = 20;
          }
          
          const dishName = language === 'en' ? dish.name : dish.nameTamil;
          const vegLabel = dish.isVeg ? (language === 'en' ? '(Veg)' : '(சைவ)') : (language === 'en' ? '(Non-Veg)' : '(அசைவ)');
          
          doc.text(`• ${dishName} ${vegLabel}`, 25, yPos);
          yPos += 7;
        });
        
        yPos += 5;
      }
    });

    // Footer
    doc.setFontSize(10);
    doc.text(language === 'en' ? 'Contact us on WhatsApp for orders!' : 'ஆர்டர்களுக்கு வாட்ஸ்அப்பில் தொடர்பு கொள்ளவும்!', 20, 285);
    
    doc.save('nilgiri-catering-menu.pdf');
    
    toast({
      title: t('PDF Generated!', 'PDF உருவாக்கப்பட்டது!'),
      description: t('Menu PDF has been downloaded', 'மெனு PDF பதிவிறக்கம் செய்யப்பட்டது'),
    });
  };

  return (
    <Button 
      onClick={generatePDF}
      size="lg"
      className="gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90"
    >
      <FileDown className="h-5 w-5" />
      {t('Download Menu PDF', 'மெனு PDF பதிவிறக்கம்')}
    </Button>
  );
};

export default PDFGenerator;
